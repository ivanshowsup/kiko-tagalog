const $=s=>document.querySelector(s);
const native=window.Kiko||{speak(){},listen(){onSpeechError('unavailable')},stop(){},voiceOk:()=>true,installVoice(){}};
const state=load(localStorage.getItem('progress'),localStorage.getItem('stars'));
const save=()=>localStorage.setItem('progress',JSON.stringify(state));
save();localStorage.removeItem('stars');
let lesson,level,cards,step,heard=null,micFailed=null,since=0,repeat=null,view='map',mistakes,timer;
const day=()=>today(new Date());
const missed=key=>{miss(state,key,day());save()};
const wordKey=(l,w)=>`${l.id}|w|${w}`,talkKey=(l,q)=>`${l.id}|t|${q}`;

const speak=t=>native.speak(t);
// Draws a screen; h is [html, {selector: handler}].
function show(name,html,on={}){
  clearTimeout(timer);native.stop();heard=null;repeat=null;view=name;
  $('#app').innerHTML=html;
  for(const [sel,fn] of Object.entries(on))
    document.querySelectorAll(sel).forEach((el,i)=>el.onclick=()=>fn(el,i));
  window.scrollTo(0,0);
}
const header=(i,n)=>`<div class="top"><button class="home" aria-label="Home">🏠</button><div class="bar"><i style="width:${100*i/n}%"></i></div></div>`;
const kiko=(tl,en)=>`<div class="kiko"><span>🐃</span><div class="bubble"><b>${tl}</b><small>${en}</small></div></div>`;

// broken() runs when the mic cannot be used at all, not when it just heard nothing.
function listen(cb,broken){
  // A second tap while listening would make the recognizer report itself busy.
  // After a while, allow it: a paused app may never answer.
  if(heard&&Date.now()-since<8000)return;
  since=Date.now();
  const m=$('.msg');heard=cb;micFailed=broken;m.textContent='👂 Listening...';native.listen();
}
window.onHeard=list=>{const cb=heard;heard=null;if(cb)cb(list)};
window.onSpeechError=why=>{
  const m=$('.msg');if(!heard||!m)return;
  heard=null;
  m.textContent=why==='nomatch'?'I did not hear you. Try again!':why==='denied'?'No microphone. Tap instead!':'The mic is not working. Tap instead!';
  if(why!=='nomatch'&&micFailed)micFailed();
};
// Also runs on every return to the app. A question asked before the voice was ready is repeated.
window.onVoice=()=>{if(view==='map')map();else if(repeat&&!heard)repeat()};
window.appBack=()=>{if(view==='map')return false;map();return true};

function map(){
  const warn=native.voiceOk()?'':`<div class="warn">🔇 Grown-ups: this phone has no Filipino voice yet. <button class="voice">Get the voice</button></div>`;
  show('map',`<h1>🐃 Kiko</h1>${kiko('Kumusta! Ako si Kiko.','Hi! I am Kiko. Pick a lesson.')}${warn}`+
    LESSONS.map(l=>{const n=state.passed[l.id]||0;return `<button class="lesson"><span class="pic">${l.icon}</span><span>${l.name}<small>${'●'.repeat(n)+'○'.repeat(3-n)} levels</small></span><em>${'⭐'.repeat(state.stars[l.id]||0)}</em></button>`}).join('')+
    `<button class="info">For grown-ups</button>`,{
    '.lesson':(_,i)=>{const l=LESSONS[i];if(openLevel(state,l.id)===1)start(l,1);else levels(l)},
    '.info':grownups,'.voice':()=>native.installVoice(),
    '.kiko':()=>speak('Kumusta! Ako si Kiko.')});
  daily();
}

function levels(l){
  const open=openLevel(state,l.id);
  show('levels',header(0,1)+`<h1>${l.icon} ${l.name}</h1>`+
    [['Copy','Hear it and say it'],['Recall','Answer using picture hints'],['Talk','Answer all by yourself']]
      .map(([name,what],i)=>`<button class="level" ${i<open?'':'disabled'}>${i<open?'':'🔒 '}${i+1} ${name}<small>${what}</small></button>`).join(''),{
    '.home':map,'.level':(_,i)=>start(l,i+1)});
}

function start(l,lv){
  lesson=l;level=lv;step=0;mistakes=0;
  // Level 1 teaches the words, then the sentences that answer Kiko.
  cards=l.words.map(([tl,en,pic])=>({tl,en,pic,key:wordKey(l,tl)})).concat(
    l.talk.flatMap(t=>right(t.choices).map(c=>({tl:c[0],en:c[1],pic:hint(l.words,c[0])||'💬',key:talkKey(l,t.say),asked:t}))));
  if(lv===1)learn();else converse();
}

function grownups(){
  show('info',header(1,1)+`<h1>For grown-ups</h1><div class="bubble">Each topic has 3 levels. 1 Copy: hear and say words and sentences, play a game, then talk with Kiko. 2 Recall: answer using picture hints. 3 Talk: answer with no hints. The first visit of the day reviews what was missed. One level a day is plenty. Use the words at home too!</div>`+
    LESSONS.map(l=>`<div class="bubble"><b>${l.icon} ${l.name}</b><small>${l.goal}</small></div>`).join('')+
    `<div class="bubble"><small>Progress stays on this phone. The app saves no recordings. Android's speech service listens when the mic is tapped, and may use the internet.</small></div>`,{'.home':map});
}

// 1. Hear and say each word, then each answer sentence.
function learn(){
  const {tl,en,pic,key,asked}=cards[step];
  show('learn',header(step,cards.length)+
    (asked?`<small>Kiko asks: <b>${asked.say}</b> (${asked.en}) You can answer:</small>`:'')+
    `<div class="card${asked?' sentence':''}"><div class="pic">${pic}</div><b>${tl}</b><small>${en}</small></div>
    <div class="row"><button class="hear">🔊 Hear it</button><button class="say">🎤 Say it</button></div>
    <div class="msg"></div><button class="go end">Next ➡️</button>`,{
    '.home':map,'.hear':()=>speak(tl),
    '.say':()=>listen(list=>{
      const ok=heardMatches(list,tl);if(!ok)missed(key);
      $('.msg').textContent=ok?'⭐ Galing! Great!':'Good try! Listen and say it again.';
    }),
    '.go':()=>{if(++step<cards.length)learn();else{step=0;game(shuffle(lesson.words))}}});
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
      if(picks[i]!==word){mistakes++;missed(wordKey(lesson,word[0]));el.classList.add('wrong');$('.msg').textContent=`That is "${picks[i][0]}". Try again!`;speak(picks[i][0]);return}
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
      const i=answerIndex(list,t.choices,lesson.words);
      if(i<0)$('.msg').textContent='Hmm, say it again, or tap an answer.';else answer(t.choices[i]);
    })});
  speak(t.say);
}
function answer([tl,en,reply,replyEn,ok]){
  const t=lesson.talk[step];
  if(ok===0)missed(talkKey(lesson,t.say));
  show('talk',header(step+1,lesson.talk.length)+kiko(t.say,t.en)+
    `<div class="me">${tl}<small>${en}</small></div>`+kiko(reply,replyEn)+
    `<button class="go end">Next ➡️</button>`,{
    '.home':map,'.kiko':(_,i)=>speak(i?reply:t.say),
    '.go':()=>{if(++step<lesson.talk.length)talk();else finish()}});
  speak(reply);
}

// Levels 2 and 3: the kid answers without seeing the Tagalog.
function converse(){
  const queue=level===2?lesson.talk.map(talk=>({lesson,talk})):talkSet(LESSONS,LESSONS.indexOf(lesson),state);
  let i=0,aided=false;
  const next=()=>ask(queue[i],level,a=>{
    aided=aided||a;
    if(++i<queue.length)return next();
    if(!aided){passLevel(state,lesson.id,level);save()}
    show('done',`<div class="card"><div class="pic">${aided?'💪':'🎉'}</div><b>Magaling!</b><small>${aided?'Good practice! Try again without help.':`Level ${level} done!`}</small></div><button class="go">Back to lessons</button>`,{'.go':map});
    speak('Magaling!');
  },[i,queue.length]);
  next();
}

// One question: q is {lesson,talk}; done(aided) runs after a right answer.
function ask(q,lv,done,[i,n]){
  const t=q.talk,key=talkKey(q.lesson,t.say),answers=right(t.choices);
  let aided=false,tap=false;
  const hints=answers.map(c=>{const pic=hint(q.lesson.words,c[0]);return `<button class="hint${pic?'':' words'}">${pic||c[1]}</button>`}).join('');
  show('ask',header(i,n)+kiko(t.say,lv===2?t.en:'')+
    `<div class="hints">${lv===2?hints:''}</div><div class="choices"></div>
    <button class="mic say">🎤 Talk</button><button class="help">🙋 Help me</button><div class="msg"></div>`,{
    '.home':map,'.kiko':()=>speak(t.say),
    '.mic':()=>listen(list=>{
      const found=answerIndex(list,t.choices,q.lesson.words);
      if(found<0)$('.msg').textContent='Hmm, say it again, or ask for help.';else reply(t.choices[found]);
    },()=>{tap=true;if(!$('.hint'))$('.hints').innerHTML=hints;bindHints()}),
    '.help':()=>{
      heard=null;native.stop();aided=true;missed(key);
      $('.msg').textContent='Now you say it!';
      $('.choices').innerHTML=answers.map(c=>`<button class="choice">${c[0]}<small>${c[1]}</small></button>`).join('');
      document.querySelectorAll('.choice').forEach((el,k)=>el.onclick=()=>reply(answers[k]));
      speak(answers.map(c=>c[0]).join(' '));
    }});
  function bindHints(){
    document.querySelectorAll('.hint').forEach((el,k)=>el.onclick=()=>{if(tap)reply(answers[k])});
  }
  bindHints();
  repeat=()=>speak(t.say);repeat();
  function reply([tl,en,back,backEn,ok]){
    if(ok===0){aided=true;missed(key);$('.msg').textContent=`${back} (${backEn}) Try again!`;speak(back);return}
    if(!aided){recall(state,key,day());save()}
    show('ask',header(i+1,n)+kiko(t.say,lv===2?t.en:'')+
      `<div class="me">${tl}<small>${en}</small></div>`+kiko(back,backEn)+
      `<button class="go end">Next ➡️</button>`,{
      '.home':map,'.kiko':(_,k)=>speak(k?back:t.say),'.go':()=>done(aided)});
    speak(back);
  }
}

// The first session of each day opens with what the kid missed, oldest first.
function daily(){
  if(state.day===day())return;
  state.day=day();save();
  const items=due(state,day(),Infinity).map(key=>({key,...findItem(LESSONS,key)})).filter(x=>x.lesson).slice(0,5);
  if(!items.length)return;
  let i=0;
  const next=()=>{
    if(i>=items.length)return map();
    const item=items[i],bar=[i,items.length],done=()=>{i++;next()};
    if(item.word)askWord(item,done,bar);else ask(item,2,done,bar);
  };
  next();
}

function askWord({key,word:[tl,en,pic]},done,[i,n]){
  let aided=false,solved=false;
  show('ask',header(i,n)+kiko('Ano ito?','What is this?')+
    `<div class="card"><div class="pic">${pic}</div></div>
    <button class="mic say">🎤 Talk</button><button class="help">🙋 Help me</button><div class="msg"></div><div class="grid"></div><div class="next end"></div>`,{
    '.home':map,'.kiko':()=>speak('Ano ito?'),
    '.mic':()=>listen(list=>{
      if(!heardMatches(list,tl)){$('.msg').textContent='Hmm, say it again, or ask for help.';return}
      if(!aided){recall(state,key,day());save()}
      reveal('⭐ Galing!');
    },tapInstead),
    '.help':()=>{heard=null;native.stop();aided=true;missed(key);reveal('Now you say it!')}});
  repeat=()=>speak('Ano ito?');repeat();
  // Without a mic, picking the word for the picture counts as recalling it.
  function tapInstead(){
    const words=findItem(LESSONS,key).lesson.words.map(w=>w[0]);
    const picks=shuffle([tl,...shuffle(words.filter(w=>w!==tl)).slice(0,2)]);
    $('.grid').innerHTML=picks.map(w=>`<button class="pick word">${w}</button>`).join('');
    document.querySelectorAll('.pick').forEach((el,k)=>el.onclick=()=>{
      if(solved)return;
      solved=true;
      if(picks[k]!==tl){aided=true;missed(key);el.classList.add('wrong');reveal('It is');return}
      if(!aided){recall(state,key,day());save()}
      el.classList.add('right');reveal('⭐ Galing!');
    });
  }
  function reveal(msg){
    $('.msg').textContent=`${msg} ${tl} = ${en}`;speak(tl);
    $('.next').innerHTML='<button class="go">Next ➡️</button>';
    $('.next .go').onclick=done;
  }
}

function finish(){
  const n=stars(mistakes);
  state.stars[lesson.id]=Math.max(n,state.stars[lesson.id]||0);
  passLevel(state,lesson.id,1);save();
  show('done',`<div class="card"><div class="pic">🎉</div><b>Magaling!</b><small>You finished ${lesson.name}.</small><h1>${'⭐'.repeat(n)}</h1></div><button class="go">Back to lessons</button>`,{'.go':map});
  speak('Magaling!');
}
map();
