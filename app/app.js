const $=s=>document.querySelector(s);
const native=window.Kiko||{speak(){},speakEnglish(){},listen(){onSpeechError('unavailable')},stop(){},voiceOk:()=>true,installVoice(){}};
// Saved data is only trusted as far as it makes sense.
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
const done=load('stars'),place=load('place'),told=load('stories');
// Version 1.1 kept stars under 'progress'. It is left there untouched.
for(const [k,v] of Object.entries(load('progress').stars||{}))done[k]=Math.max(+done[k]||0,+v||0);
for(const k in done)done[k]=Math.max(0,Math.min(3,Math.floor(+done[k])||0));
localStorage.setItem('stars',JSON.stringify(done));
// What the child has met: {word: {box, due}}.
const WORDS=LESSONS.flatMap(l=>l.words);
const memory=load('words');
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const remember=()=>localStorage.setItem('words',JSON.stringify(memory));
for(const k in memory)if(!(WORDS.some(w=>w[0]===k)&&memory[k]&&Number.isInteger(memory[k].box)&&memory[k].box>=0&&memory[k].box<=5&&Number.isInteger(memory[k].due)))delete memory[k];
// Lessons finished before review existed start out due.
for(const l of LESSONS)if(done[l.id])for(const [w] of l.words)if(!memory[w])memory[w]={box:1,due:today()};
remember();
let lesson,stage,step,order,played,mistakes,heard=null,listening=false,view='map',timer;

const HELP={
  map:'Tap a picture to start a lesson or a story.',
  choose:'Tap where you want to start.',
  learn:'Tap the speaker to listen. Tap the microphone and say the word. Then tap the green arrow.',
  game:'Listen to the word. Then tap the picture that matches.',
  talk:'Listen. Tap the microphone and answer, or tap an answer.',
  answer:'Tap the green arrow to go on.',
  review:'Look at the picture. Tap the microphone and say the word in Tagalog. If you are not sure, tap show choices.'};

// Kiko stays quiet while the mic is open, so it never hears itself.
const speak=t=>{if(!listening)native.speak(t)};
const lock=on=>{listening=on;document.querySelectorAll('.say,.hear,.help').forEach(b=>b.disabled=on)};
// Draws a screen; h is [html, {selector: handler}].
function show(name,html,on={}){
  clearTimeout(timer);native.stop();heard=null;listening=false;view=name;
  $('#app').innerHTML=html;
  const all={'.home':map,'.help':()=>{if(!listening)native.speakEnglish(HELP[view])},...on};
  for(const [sel,fn] of Object.entries(all))
    document.querySelectorAll(sel).forEach((el,i)=>el.onclick=()=>fn(el,i));
  window.scrollTo(0,0);
}
const home='<button class="home" aria-label="Home">🏠</button>';
const help='<button class="help" aria-label="Help">❓</button>';
// One bar for the whole lesson: hear and say, then the game, then the talk.
const header=(extra=0)=>{
  const w=(lesson.words||[]).length,before={learn:0,game:w,talk:2*w}[stage];
  return `<div class="top">${home}<div class="bar"><i style="width:${100*(before+step+extra)/(2*w+lesson.talk.length)}%"></i></div>${help}</div>`;
};
const title=t=>`<h1 class="sr">${lesson.name}: ${t}</h1>`;
const msg='<div class="msg" role="status"></div>';
const kiko=(tl,en,who='🐃')=>`<div class="kiko"><span aria-hidden="true">${who}</span><div class="bubble"><b>${tl}</b><small>${en}</small></div></div>`;

function listen(cb){
  if(listening)return;
  heard=cb;lock(true);$('.msg').textContent='👂 Listening...';native.listen();
}
window.onHeard=list=>{const cb=heard;heard=null;lock(false);if(cb)cb(list)};
window.onSpeechError=why=>{
  heard=null;lock(false);const m=$('.msg');if(!m)return;
  m.textContent=why==='cancelled'?'':why==='nomatch'?'I did not hear you. Try again!':why==='denied'?'No microphone. Tap instead!':'The mic is not working. Tap instead!';
};
window.onVoice=()=>{if(view==='map')map()};
window.appBack=()=>{if(view==='map')return false;map();return true};

// Where a child is in a lesson, so leaving does not lose it.
function save(at=stage,n=step){
  place[lesson.id]={stage:at,step:n,mistakes,order,played};
  localStorage.setItem('place',JSON.stringify(place));
}
function forget(){delete place[lesson.id];localStorage.setItem('place',JSON.stringify(place))}
function saved(l){
  const p=place[l.id];
  if(!p||!Number.isInteger(p.step)||p.step<0)return null;
  const w=(l.words||[]).length,size={learn:w,game:w,talk:l.talk.length}[p.stage];
  if(!(p.step<size))return null;
  if(p.stage==='game'&&!(Array.isArray(p.order)&&p.order.length===l.words.length&&l.words.every((_,i)=>p.order.includes(i))))return null;
  return p;
}

function map(){
  const warn=native.voiceOk()?'':`<div class="warn">🔇 Grown-ups: this phone has no Filipino voice yet. <button class="voice">Get the voice</button></div>`;
  const next=LESSONS.find(l=>!done[l.id]);
  const n=dueWords(memory,today(),8).length;
  const again=n?`<button class="review say">🔁 Review with Kiko<small>${n} word${n>1?'s':''}</small></button>`:'';
  show('map',`<div class="top"><h1>🐃 Kiko</h1>${help}</div>${kiko('Kumusta! Ako si Kiko.','Hi! I am Kiko. Pick a lesson or a story.')}${warn}${again}`+
    LESSONS.map(l=>`<button class="lesson${l===next?' next':''}"><span class="pic">${l.icon}</span><span>${l.name}<small>${saved(l)?'⏸ Keep going':l===next?'▶ Start here':l.words.length+' words'}</small></span><em>${'⭐'.repeat(done[l.id]||0)}</em></button>`).join('')+
    `<h2>Stories</h2>`+
    STORIES.map(s=>`<button class="story"><span class="pic">${s.icon}</span><span>${s.name}<small>${saved(s)?'⏸ Keep going':'Talk it through'}</small></span><em>${told[s.id]?'✅':''}</em></button>`).join('')+
    `<button class="info">For grown-ups</button>`,{
    '.lesson':(_,i)=>open(LESSONS[i]),
    '.review':startReview,
    '.story':(_,i)=>open(STORIES[i]),
    '.info':grownups,'.voice':()=>native.installVoice(),
    '.kiko':()=>speak('Kumusta! Ako si Kiko.')});
}

// Questions that make sense away from the app.
const AT_HOME=['Kumusta ka?','Sino ang kasama mo sa bahay?','May kapatid ka ba?','Mahal mo ba ang lola mo?','Ilang taon ka na?',
  'Ilan ang mata mo?','Ano ang paborito mong kulay?','Gutom ka na ba?','Ano ang gusto mong kainin?','Ano ang gusto mong inumin?',
  'Ano ang paborito mong hayop?','Ano ang nasa bag mo?','Kumusta ang pakiramdam mo?','Ano ang gusto mong gawin?'];
// A line to use at home, from a finished lesson; a new one each day.
function dinner(){
  const lines=LESSONS.filter(l=>done[l.id]).flatMap(l=>l.talk).filter(t=>AT_HOME.includes(t.say));
  return lines.length?lines[today()%lines.length]:LESSONS[0].talk[1];
}
function progress(){
  const known=WORDS.filter(([w])=>memory[w]);
  const group=(cls,name,test)=>{
    const list=known.filter(([w])=>test(memory[w].box));
    return list.length?`<div class="bubble ${cls}"><b>${name} (${list.length})</b><small>${list.map(([tl,en])=>`${tl} (${en})`).join(', ')}</small></div>`:'';
  };
  const lessons=LESSONS.filter(l=>done[l.id]).length,stories=STORIES.filter(s=>told[s.id]).length;
  const line=dinner(),[say,meaning]=line.choices[0];
  return `<div class="bubble"><b>${lessons} of ${LESSONS.length} lessons</b><small>${stories} of ${STORIES.length} stories</small></div>`+
    (known.length?group('solid','Solid',b=>b>=3)+group('learning','Still learning',b=>b===1||b===2)+group('shaky','Needs practice',b=>b===0)
      :'<div class="bubble"><small>No words yet. They appear here after a picture game.</small></div>')+
    `<div class="bubble"><small>Try at dinner. Ask:</small><b>${line.say}</b><small>${line.en}</small><small>They can answer:</small><b>${say}</b><small>${meaning}</small></div>
    <button class="dinner hear">🔊 Hear the question</button>`;
}
function grownups(){
  show('info',`<div class="top">${home}</div><h1>For grown-ups</h1>`+progress()+
    `<div class="bubble">Each lesson takes about 5 minutes: hear the words, say them, play a game, then talk with Kiko. One new lesson a day is plenty, plus the short review when it appears: words come back after a day, then less often as your child remembers them. Use the words at home too!</div>`+
    LESSONS.map(l=>`<div class="bubble"><b>${l.icon} ${l.name}</b><small>${l.goal}</small></div>`).join('')+
    `<div class="bubble"><small>Stars, stories, your place and how well each word is remembered stay on this phone. The app saves no recordings. Android's speech service listens when the mic is tapped, and may use the internet.</small></div>`,
    {'.dinner':()=>speak(dinner().say)});
}

function open(l){
  lesson=l;
  const p=saved(l);
  if(!p)return fresh();
  choose([['resume','▶️ Keep going',()=>{({stage,step,order,played}=p);mistakes=+p.mistakes||0;run()}],
    ['restart','🔁 Start over',()=>{forget();fresh()}]]);
}
// A finished lesson can be replayed from any part.
function fresh(){
  if(!lesson.words)return start('talk');
  if(!done[lesson.id])return start('learn');
  choose([['from-learn','🔊 Hear the words',()=>start('learn')],
    ['from-game','🖼️ Play the game',()=>start('game')],
    ['from-talk','💬 Talk with Kiko',()=>start('talk')]]);
}
function choose(list){
  show('choose',`<div class="top">${home}<h1>${lesson.icon} ${lesson.name}</h1>${help}</div>`+
    list.map(([c,label])=>`<button class="${c}">${label}</button>`).join(''),
    Object.fromEntries(list.map(([c,,fn])=>['.'+c,fn])));
}
function start(at){
  mistakes=0;played=false;order=null;stage=at;step=0;
  if(at==='game')deal();
  run();
}
const run=()=>({learn,game,talk})[stage]();

// 1. Hear and say each word.
function learn(){
  if(step>0)save();
  const [tl,en,pic]=lesson.words[step];
  show('learn',header()+title('say the word')+
    `<div class="card"><div class="pic">${pic}</div><b>${tl}</b><small>${en}</small></div>
    <div class="row"><button class="hear">🔊 Hear it</button><button class="say">🎤 Say it</button></div>
    ${msg}<button class="go end">Next ➡️</button>`,{
    '.hear':()=>speak(tl),
    '.say':()=>listen(list=>{$('.msg').textContent=heardMatches(list,tl)?'⭐ Galing! Great!':'Good try! Listen and say it again.'}),
    '.go':()=>{if(++step<lesson.words.length)learn();else{stage='game';step=0;deal();game()}}});
  speak(tl);
}

// 2. Listen and pick the picture.
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(p=>p[1]);
function deal(){order=shuffle(lesson.words.map((_,i)=>i))}
function game(){
  played=true;save();
  const word=lesson.words[order[step]];
  const picks=shuffle([word,...shuffle(lesson.words.filter(w=>w!==word)).slice(0,2)]);
  let solved=false,slipped=false;
  show('game',header()+title('find the picture')+kiko('Nasaan ang…','👂 Listen, then 👆 tap the picture.')+
    `<button class="hear say">🔊 ${word[0]}</button><div class="grid">${picks.map(p=>`<button class="pick" aria-label="${p[1]}">${p[2]}</button>`).join('')}</div>${msg}`,{
    '.hear':()=>speak(word[0]),
    '.pick':(el,i)=>{
      if(solved||el.classList.contains('wrong'))return;
      if(picks[i]!==word){mistakes++;slipped=true;save();el.classList.add('wrong');$('.msg').textContent=`That is "${picks[i][0]}". Try again!`;speak(picks[i][0]);return}
      solved=true;el.classList.add('right');
      if(!memory[word[0]]){memory[word[0]]={box:slipped?0:1,due:today()+1};remember()}$('.msg').textContent=`Tama! ${word[0]} = ${word[1]}`;speak('Tama!');
      const last=step+1===order.length;
      if(last)save('talk',0);else save('game',step+1);
      timer=setTimeout(()=>{if(last){stage='talk';step=0;talk()}else{step++;game()}},1500);
    }});
  speak(word[0]);
}

// 3. Talk with Kiko.
function talk(){
  save();
  const t=lesson.talk[step];
  show('talk',header()+title(lesson.who?'talk':'talk with Kiko')+kiko(t.say,t.en,lesson.who)+
    `<div class="choices"><small>Say one of these with the mic, or tap it:</small></div>`+
    t.choices.map(c=>`<button class="choice">${c[0]}<small>${c[1]}</small></button>`).join('')+
    `<button class="mic say">🎤 Talk</button>${msg}`,{
    '.kiko':()=>speak(t.say),
    '.choice':(_,i)=>answer(t.choices[i]),
    '.mic':()=>listen(list=>{
      const i=bestMatch(list,t.choices.map(c=>c[0]));
      if(i<0)$('.msg').textContent='Hmm, say it again, or tap an answer.';else answer(t.choices[i]);
    })});
  speak(t.say);
}
function answer([tl,en,reply,replyEn]){
  const t=lesson.talk[step];
  if(step+1<lesson.talk.length)save('talk',step+1);
  show('answer',header(1)+title(lesson.who?'talk':'talk with Kiko')+kiko(t.say,t.en,lesson.who)+
    `<div class="me">${tl}<small>${en}</small></div>`+kiko(reply,replyEn,lesson.who)+
    `<button class="go end">Next ➡️</button>`,{
    '.kiko':(_,i)=>speak(i?reply:t.say),
    '.go':()=>{if(++step<lesson.talk.length)talk();else finish()}});
  speak(reply);
}

// Daily review: see the picture, say the word from memory.
let queue,total,asked,missed;
function startReview(){
  queue=dueWords(memory,today(),8).map(k=>WORDS.find(w=>w[0]===k));
  total=queue.length;asked=0;missed=new Set();
  ask();
}
const reviewTop=()=>`<div class="top">${home}<div class="bar"><i style="width:${100*asked/(asked+queue.length)}%"></i></div>${help}</div><h1 class="sr">Review</h1>`;
function ask(){
  if(!queue.length){
    const left=dueWords(memory,today(),WORDS.length).length;
    const after=left?`${left} more ${left>1?'are':'is'} waiting whenever you like.`:'Come back tomorrow!';
    show('done',`<div class="card"><div class="pic">🌟</div><h1>Magaling!</h1><small>You reviewed ${total} word${total>1?'s':''}. ${after}</small></div><button class="go">Back home</button>`,{'.go':map});
    return speak('Magaling!');
  }
  const [tl,en,pic]=queue[0];
  show('review',reviewTop()+kiko('Paano ito sabihin?','How do you say this in Tagalog?')+
    `<div class="card"><div class="pic">${pic}</div><small>${en}</small></div>
    <button class="mic say">🎤 Say it</button><button class="choices-btn">👀 Show choices</button>${msg}`,{
    '.kiko':()=>speak('Paano ito sabihin?'),
    // The mic often mishears children, so a miss here only asks again.
    '.mic':()=>listen(list=>{if(heardMatches(list,tl))settle(true);else $('.msg').textContent='Try again, or tap show choices.'}),
    '.choices-btn':options});
}
function options(){
  const word=queue[0],[tl,en,pic]=word;
  const opts=shuffle([word,...shuffle(WORDS.filter(w=>w[0]!==tl&&w[1]!==en)).slice(0,2)]);
  show('review',reviewTop()+kiko('Paano ito sabihin?','Tap the Tagalog word.')+
    `<div class="card"><div class="pic">${pic}</div><small>${en}</small></div>`+
    opts.map(o=>`<button class="opt">${o[0]}</button>`).join(''),
    {'.opt':(_,i)=>settle(opts[i]===word&&'hint')});
}
// Only the first try in a round changes when a word comes back.
function settle(right){
  const word=queue.shift(),[tl,en,pic]=word;
  if(!missed.has(tl)){
    memory[tl]=review(memory[tl],right,today());remember();
    if(!right){missed.add(tl);queue.push(word)}
  }
  if(queue[queue.length-1]!==word)asked++; // a missed word is still to come
  show('answer',reviewTop()+
    `<div class="card ${right?'right':'wrong'}"><div class="pic">${pic}</div><b>${tl}</b><small>${en}</small></div>
    <div class="msg" role="status">${right?'⭐ Tama!':'Let us try that one again soon.'}</div>
    <button class="hear">🔊 Hear it</button><button class="go end">Next ➡️</button>`,
    {'.hear':()=>speak(tl),'.go':ask});
  speak(tl);
}

// Stars come from the game, so a talk-only replay leaves them alone.
function finish(){
  const n=played?stars(mistakes):0;
  if(n){done[lesson.id]=Math.max(n,done[lesson.id]||0);localStorage.setItem('stars',JSON.stringify(done))}
  if(lesson.who){told[lesson.id]=1;localStorage.setItem('stories',JSON.stringify(told))}
  forget();
  show('done',`<div class="card"><div class="pic">🎉</div><h1>Magaling!</h1><small>You finished ${lesson.name}.</small>${n?`<h1>${'⭐'.repeat(n)}</h1>`:''}</div><button class="go">Back to lessons</button>`,{'.go':map});
  speak('Magaling!');
}
map();
