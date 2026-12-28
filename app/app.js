const $=s=>document.querySelector(s);
const native=window.Kiko||{speak(){},listen(){onSpeechError('unavailable')},stop(){},voiceOk:()=>true,installVoice(){}};
let done={};try{done=JSON.parse(localStorage.getItem('stars'))||{}}catch(e){}
let lesson,step,heard=null,view='map',mistakes,timer;

const speak=t=>native.speak(t);
// Draws a screen; h is [html, {selector: handler}].
function show(name,html,on={}){
  clearTimeout(timer);native.stop();heard=null;view=name;
  $('#app').innerHTML=html;
  for(const [sel,fn] of Object.entries(on))
    document.querySelectorAll(sel).forEach((el,i)=>el.onclick=()=>fn(el,i));
  window.scrollTo(0,0);
}
const header=(i,n)=>`<div class="top"><button class="home" aria-label="Home">🏠</button><div class="bar"><i style="width:${100*i/n}%"></i></div></div>`;
const kiko=(tl,en)=>`<div class="kiko"><span>🐃</span><div class="bubble"><b>${tl}</b><small>${en}</small></div></div>`;

function listen(cb){
  const m=$('.msg');heard=cb;m.textContent='👂 Listening...';native.listen();
}
window.onHeard=list=>{const cb=heard;heard=null;if(cb)cb(list)};
window.onSpeechError=why=>{
  heard=null;const m=$('.msg');if(!m)return;
  m.textContent=why==='nomatch'?'I did not hear you. Try again!':why==='denied'?'No microphone. Tap instead!':'The mic is not working. Tap instead!';
};
window.onVoice=()=>{if(view==='map')map()};
window.appBack=()=>{if(view==='map')return false;map();return true};

function map(){
  const warn=native.voiceOk()?'':`<div class="warn">🔇 Grown-ups: this phone has no Filipino voice yet. <button class="voice">Get the voice</button></div>`;
  show('map',`<h1>🐃 Kiko</h1>${kiko('Kumusta! Ako si Kiko.','Hi! I am Kiko. Pick a lesson.')}${warn}`+
    LESSONS.map(l=>`<button class="lesson"><span class="pic">${l.icon}</span><span>${l.name}<small>${l.words.length} words</small></span><em>${'⭐'.repeat(done[l.id]||0)}</em></button>`).join('')+
    `<button class="info">For grown-ups</button>`,{
    '.lesson':(_,i)=>{lesson=LESSONS[i];step=0;mistakes=0;learn()},
    '.info':grownups,'.voice':()=>native.installVoice(),
    '.kiko':()=>speak('Kumusta! Ako si Kiko.')});
}

function grownups(){
  show('info',header(1,1)+`<h1>For grown-ups</h1><div class="bubble">Each lesson takes about 5 minutes: hear the words, say them, play a game, then talk with Kiko. One lesson a day is plenty. Use the words at home too!</div>`+
    LESSONS.map(l=>`<div class="bubble"><b>${l.icon} ${l.name}</b><small>${l.goal}</small></div>`).join('')+
    `<div class="bubble"><small>Stars stay on this phone. The app saves no recordings. Android's speech service listens when the mic is tapped, and may use the internet.</small></div>`,{'.home':map});
}

// 1. Hear and say each word.
function learn(){
  const [tl,en,pic]=lesson.words[step];
  show('learn',header(step,lesson.words.length)+
    `<div class="card"><div class="pic">${pic}</div><b>${tl}</b><small>${en}</small></div>
    <div class="row"><button class="hear">🔊 Hear it</button><button class="say">🎤 Say it</button></div>
    <div class="msg"></div><button class="go end">Next ➡️</button>`,{
    '.home':map,'.hear':()=>speak(tl),
    '.say':()=>listen(list=>{$('.msg').textContent=heardMatches(list,tl)?'⭐ Galing! Great!':'Good try! Listen and say it again.'}),
    '.go':()=>{if(++step<lesson.words.length)learn();else{step=0;game(shuffle(lesson.words))}}});
  speak(tl);
}

// 2. Listen and pick the picture.
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(p=>p[1]);
function game(order){
  const word=order[step];
  const picks=shuffle([word,...shuffle(lesson.words.filter(w=>w!==word)).slice(0,2)]);
  let solved=false;
  show('game',header(step,order.length)+kiko('Nasaan ang…','Listen, then tap the picture.')+
    `<button class="hear say">🔊 ${word[0]}</button><div class="grid">${picks.map(p=>`<button class="pick" aria-label="${p[1]}">${p[2]}</button>`).join('')}</div><div class="msg"></div>`,{
    '.home':map,'.hear':()=>speak(word[0]),
    '.pick':(el,i)=>{
      if(solved)return;
      if(picks[i]!==word){mistakes++;el.classList.add('wrong');$('.msg').textContent=`That is "${picks[i][0]}". Try again!`;speak(picks[i][0]);return}
      solved=true;el.classList.add('right');$('.msg').textContent=`Tama! ${word[0]} = ${word[1]}`;speak('Tama!');
      timer=setTimeout(()=>{if(++step<order.length)game(order);else{step=0;talk()}},1500);
    }});
  speak(word[0]);
}

// 3. Talk with Kiko.
function talk(){
  const t=lesson.talk[step];
  show('talk',header(step,lesson.talk.length)+kiko(t.say,t.en)+
    `<div class="chat"></div><div class="choices"><small>Say one of these with the mic, or tap it:</small></div>`+
    t.choices.map(c=>`<button class="choice">${c[0]}<small>${c[1]}</small></button>`).join('')+
    `<button class="mic say">🎤 Talk</button><div class="msg"></div>`,{
    '.home':map,'.kiko':()=>speak(t.say),
    '.choice':(_,i)=>answer(t.choices[i]),
    '.mic':()=>listen(list=>{
      const i=bestMatch(list,t.choices.map(c=>c[0]));
      if(i<0)$('.msg').textContent='Hmm, say it again, or tap an answer.';else answer(t.choices[i]);
    })});
  speak(t.say);
}
function answer([tl,en,reply,replyEn]){
  const t=lesson.talk[step];
  show('talk',header(step+1,lesson.talk.length)+kiko(t.say,t.en)+
    `<div class="me">${tl}<small>${en}</small></div>`+kiko(reply,replyEn)+
    `<button class="go end">Next ➡️</button>`,{
    '.home':map,'.kiko':(_,i)=>speak(i?reply:t.say),
    '.go':()=>{if(++step<lesson.talk.length)talk();else finish()}});
  speak(reply);
}

function finish(){
  const n=stars(mistakes);
  done[lesson.id]=Math.max(n,done[lesson.id]||0);
  localStorage.setItem('stars',JSON.stringify(done));
  show('done',`<div class="card"><div class="pic">🎉</div><b>Magaling!</b><small>You finished ${lesson.name}.</small><h1>${'⭐'.repeat(n)}</h1></div><button class="go">Back to lessons</button>`,{'.go':map});
  speak('Magaling!');
}
map();
