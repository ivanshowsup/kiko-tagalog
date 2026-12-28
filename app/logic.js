// Forgiving matching for a child's speech.
const NUM={isa:1,dalawa:2,tatlo:3,apat:4,lima:5,anim:6,pito:7,pitong:7,walo:8,walong:8,siyam:9};
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9ñ ]/g,' ').split(/\s+/)
  .filter(w=>w&&w!=='po').map(w=>NUM[w]||w).join(' ');
function dist(a,b){
  let row=[...Array(b.length+1).keys()];
  for(let i=1;i<=a.length;i++){
    let prev=row[0];row[0]=i;
    for(let j=1;j<=b.length;j++){const t=row[j];row[j]=Math.min(t+1,row[j-1]+1,prev+(a[i-1]!==b[j-1]));prev=t;}
  }
  return row[b.length];
}
// Index of the closest wanted phrase, or -1.
function bestMatch(heard,wanted){
  let best=-1,score=1;
  wanted.map(norm).forEach((w,i)=>heard.map(norm).forEach(h=>{
    if(!h||!w)return;
    const d=(' '+h+' ').includes(' '+w+' ')?0:dist(h,w);
    const s=d/w.length, ok=d===0||(w.length>=4&&d<=Math.max(1,Math.floor(w.length*0.2)));
    if(ok&&s<score){score=s;best=i;}
  }));
  return best;
}
const heardMatches=(heard,wanted)=>bestMatch(heard,[wanted])===0;
const stars=mistakes=>mistakes===0?3:mistakes<=2?2:1;
// Progress: levels passed, stars, and what to review.
function load(progress,oldStars){
  const read=t=>{try{return JSON.parse(t)||{}}catch(e){return{}}};
  const s={passed:{},stars:{},review:{},day:'',...read(progress)};
  for(const [id,n] of Object.entries(read(oldStars))){
    s.stars[id]=Math.max(n,s.stars[id]||0);s.passed[id]=Math.max(1,s.passed[id]||0);
  }
  return s;
}
const openLevel=(s,id)=>Math.min((s.passed[id]||0)+1,3);
const passLevel=(s,id,level)=>{s.passed[id]=Math.max(level,s.passed[id]||0)};
const today=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
function miss(s,key,day){s.review[key]={added:(s.review[key]||{}).added||day,good:[]};}
// Two unaided answers on different days retire an item.
function recall(s,key,day){
  const r=s.review[key];
  if(!r||r.good.includes(day))return;
  r.good.push(day);
  if(r.good.length>=2)delete s.review[key];
}
const due=(s,day,max=5)=>Object.keys(s.review).filter(k=>!s.review[k].good.includes(day))
  .sort((a,b)=>s.review[a].added.localeCompare(s.review[b].added)).slice(0,max);
function findItem(lessons,key){
  const [id,type,text]=key.split('|');
  const lesson=lessons.find(l=>l.id===id);
  if(!lesson)return null;
  if(type==='w'){const word=lesson.words.find(w=>w[0]===text);return word?{lesson,word}:null}
  const talk=lesson.talk.find(t=>t.say===text);
  return talk?{lesson,talk}:null;
}
// The lesson word used in a sentence, or null.
function wordIn(words,tagalog){
  const said=' '+norm(tagalog)+' ';
  return words.filter(w=>said.includes(' '+norm(w[0])+' ')).sort((a,b)=>b[0].length-a[0].length)[0]||null;
}
const hint=(words,tagalog)=>(wordIn(words,tagalog)||[])[2]||null;
// Which choice the kid said: the whole sentence, or else just its key word ("Manok po").
function answerIndex(heard,choices,words){
  const whole=bestMatch(heard,choices.map(c=>c[0]));
  if(whole>=0)return whole;
  const keys=choices.map(c=>(wordIn(words,c[0])||[''])[0]);
  return bestMatch(heard,keys);
}
// A lesson's questions, plus one from each of up to 2 earlier lessons the kid has passed.
function talkSet(lessons,index,s){
  const own=lessons[index].talk.map(talk=>({lesson:lessons[index],talk}));
  const earlier=lessons.slice(0,index).filter(l=>s.passed[l.id]>=1).slice(-2).reverse();
  return own.concat(earlier.map(lesson=>({lesson,talk:lesson.talk[Math.floor(Math.random()*lesson.talk.length)]})));
}
// Answers that are not factually wrong.
const right=choices=>choices.filter(c=>c[4]!==0);
if(typeof module!=='undefined')module.exports={bestMatch,heardMatches,stars,load,openLevel,passLevel,today,miss,recall,due,findItem,hint,talkSet,right,answerIndex};
