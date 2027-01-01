// Forgiving matching for a child's speech.
const NUM={isa:1,dalawa:2,tatlo:3,apat:4,lima:5,anim:6,pito:7,pitong:7,walo:8,walong:8,siyam:9,sampu:10,sampung:10,dalawang:2,tatlong:3,limang:5};
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9ñ ]/g,' ').split(/\s+/)
  .filter(w=>w&&w!=='po'&&w!=='pong').map(w=>NUM[w]||w).join(' ');
function dist(a,b){
  let row=[...Array(b.length+1).keys()];
  for(let i=1;i<=a.length;i++){
    let prev=row[0];row[0]=i;
    for(let j=1;j<=b.length;j++){const t=row[j];row[j]=Math.min(t+1,row[j-1]+1,prev+(a[i-1]!==b[j-1]));prev=t;}
  }
  return row[b.length];
}
const CLOSE=['lola','lolo','pula','pusa','ulan','ulap','kama','kamay','kami','tayo','kayo','sila','siya'];
// Numbers, and words one letter apart that mean different things, must be exact.
const exact=s=>[...new Set(s.split(' ').filter(w=>/^\d+$/.test(w)||CLOSE.includes(w)))].join(' ');
// "Hindi" (no) turns a yes into a no, but is a fine start to an answer that already says no.
const negated=(h,w)=>/\bhindi\b/.test(h)&&!/\b(hindi|wala|busog)\b/.test(w);
// Index of the closest wanted phrase, or -1.
function bestMatch(heard,wanted){
  let best=-1,score=1;
  // A leading "yes" may be left off.
  wanted.map(norm).flatMap((w,i)=>[[w,i],[w.replace(/^(opo|oo) /,''),i]]).forEach(([w,i])=>heard.map(norm).forEach(h=>{
    if(!h||!w)return;
    if((exact(w)&&exact(h)!==exact(w))||negated(h,w))return;
    const d=(' '+h+' ').includes(' '+w+' ')?0:dist(h,w);
    const s=d/w.length, ok=d===0||(w.length>=4&&d<=Math.max(1,Math.floor(w.length*0.2)));
    if(ok&&s<score){score=s;best=i;}
  }));
  return best;
}
const heardMatches=(heard,wanted)=>bestMatch(heard,[wanted])===0;
const stars=mistakes=>mistakes===0?3:mistakes<=2?2:1;
// Daily review: a word known better waits longer. Days are whole numbers.
const GAPS=[1,1,3,7,14,30];
// right: true from memory, 'hint' picked from choices (stays put), false missed.
const review=(e,right,today)=>{const box=right==='hint'?e.box:right?Math.min(e.box+1,5):0;return{box,due:today+GAPS[box]}};
const dueWords=(mem,today,max)=>Object.keys(mem).filter(k=>mem[k].due<=today)
  .sort((a,b)=>mem[a].box-mem[b].box||mem[a].due-mem[b].due).slice(0,max);
// The lesson word used in a sentence, or null.
function wordIn(words,tagalog){
  const said=' '+norm(tagalog)+' ';
  return words.filter(w=>said.includes(' '+norm(w[0])+' ')).sort((a,b)=>b[0].length-a[0].length)[0]||null;
}
const hint=(words,tagalog)=>(wordIn(words,tagalog)||[])[2]||null;
// Which choice the child said: the whole sentence, or else just its key word ("Manok po").
function answerIndex(heard,choices,words){
  const whole=bestMatch(heard,choices.map(c=>c[0]));
  if(whole>=0||!words)return whole;
  return bestMatch(heard,choices.map(c=>(wordIn(words,c[0])||[''])[0]));
}
// Answers that are not factually wrong.
const right=choices=>choices.filter(c=>c[4]!==0);
// A lesson's questions, plus one from each of up to 2 earlier lessons the child has finished.
function talkSet(lessons,index,passed){
  const own=lessons[index].talk.map(talk=>({lesson:lessons[index],talk}));
  const earlier=lessons.slice(0,index).filter(l=>passed[l.id]>=1).slice(-2).reverse();
  return own.concat(earlier.map(lesson=>({lesson,talk:lesson.talk[Math.floor(Math.random()*lesson.talk.length)]})));
}
if(typeof module!=='undefined')module.exports={bestMatch,heardMatches,stars,review,dueWords,hint,answerIndex,right,talkSet};
