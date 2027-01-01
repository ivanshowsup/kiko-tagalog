const assert=require('assert');
const {bestMatch,heardMatches,stars}=require('./app/logic.js');
global.window={};const L=require('./app/lessons.js');
assert(heardMatches(['magandang umaga'],'Magandang umaga!'));
assert(heardMatches(['Mabuti'],'Mabuti po'),'po is optional');
assert(heardMatches(['salamat po kiko'],'Salamat'),'extra words ok');
assert(heardMatches(['salamt'],'Salamat'),'one letter slip');
assert(!heardMatches(['aso'],'Oo'));
assert(!heardMatches(['pusa'],'Aso'));
assert(!heardMatches([],'Aso'));
assert(!heardMatches([''],'Aso'));
assert(heardMatches(['2'],'Dalawa po'),'recognizer writes digits');
assert(heardMatches(['8 taon na po ako'],'Walong taon na po ako'));
assert.strictEqual(bestMatch(['pitong taon na po ako'],['Walong taon na po ako','Pitong taon na po ako']),1);
assert.strictEqual(bestMatch(['opo may ate ako'],['Opo, may kuya ako','Opo, may ate ako']),1);
assert.deepStrictEqual([stars(0),stars(2),stars(5)],[3,2,1]);
assert.strictEqual(L.length,17);
const vocab=L.flatMap(l=>l.words.map(w=>w[0]));
assert.strictEqual(new Set(vocab).size,vocab.length,'each word taught once');
assert.strictEqual(new Set(L.map(l=>l.id)).size,L.length);
// No taught word may pass for another.
const clash=vocab.flatMap(a=>vocab.filter(b=>a!==b&&heardMatches([a],b)).map(b=>a+'>'+b));
assert.deepStrictEqual(clash,[]);
for(const l of L){
  assert(l.id&&l.name&&l.icon&&l.goal&&l.words.length>=5&&l.talk.length>=3,l.id);
  l.words.forEach(w=>assert(w.length===3&&w.every(Boolean),l.id+w));
  assert.strictEqual(new Set(l.words.map(w=>w[2])).size,l.words.length,'pictures differ in '+l.id);
  l.talk.forEach(t=>{assert(t.say&&t.en&&t.choices.length);t.choices.forEach((c,i)=>{
    assert((c.length===4||c.length===5)&&c.slice(0,4).every(Boolean));
    assert.strictEqual(bestMatch([c[0]],t.choices.map(x=>x[0])),i,c[0]);});});
}
// Words and numbers that differ by one letter are different answers.
assert(!heardMatches(['lola'],'Lolo'),'grandma is not grandpa');
assert(!heardMatches(['lolo'],'Lola'),'grandpa is not grandma');
assert(!heardMatches(['si lolo po'],'Si Lola po'));
const ages=L[2].talk[0].choices.map(c=>c[0]); // eight, seven, nine, five, six, ten
for(const h of ['4 taon na po ako','apat na taon na po ako','11 taon na po ako'])
  assert.strictEqual(bestMatch([h],ages),-1,h);
assert.strictEqual(bestMatch(['9 na taon na po ako'],ages),2);
assert.strictEqual(bestMatch(['siyam na taon na ako'],ages),2);
assert(heardMatches(['isang pusa po'],'Pusa po'),'extra number words ok');
assert(!heardMatches(['hindi mabuti'],'Mabuti po'),'"not fine" is not "fine"');
assert(heardMatches(['lola lola'],'Lola'),'repeating is fine');
assert(heardMatches(['dalawa dalawa'],'Dalawa'));
assert.strictEqual(bestMatch(['hindi po busog pa ako'],L[4].talk[0].choices.map(c=>c[0])),1,'a no answer may start with hindi');
assert.strictEqual(bestMatch(['hindi po wala'],L[1].talk[1].choices.map(c=>c[0])),2);
// Daily review: right answers come back later, missed ones tomorrow.
const {review,dueWords}=require('./app/logic.js');
let m={box:1,due:100};
m=review(m,true,100);assert.deepStrictEqual(m,{box:2,due:103});
m=review(m,true,103);assert.deepStrictEqual(m,{box:3,due:110});
assert.deepStrictEqual(review(m,false,110),{box:0,due:111});
assert.deepStrictEqual(review({box:5,due:1},true,200),{box:5,due:230},'longest gap is a month');
const mem={a:{box:3,due:10},b:{box:0,due:12},c:{box:1,due:20},d:{box:0,due:9}};
assert.deepStrictEqual(dueWords(mem,12,8),['d','b','a'],'weakest then oldest, nothing early');
assert.deepStrictEqual(dueWords(mem,12,2),['d','b']);
// "pong" is "po" with a linker, so it is optional too.
assert.strictEqual(bestMatch(['gusto ko maglaro'],L[12].talk[0].choices.map(c=>c[0])),0);
assert.strictEqual(bestMatch(['gusto ko po magbasa'],L[12].talk[0].choices.map(c=>c[0])),1);
// Picking from choices keeps the word where it is.
assert.deepStrictEqual(review({box:2,due:5},'hint',10),{box:2,due:13});
// Old Android WebViews cannot parse newer syntax.
for(const f of ['app','logic','lessons'])assert(!/\?\.|\?\?/.test(require('fs').readFileSync(__dirname+'/app/'+f+'.js','utf8')),f);
assert.strictEqual(L.find(l=>l.id==='clothes').words[0][1],'Clothes');
// Stories: short scenes that reuse words from the lessons.
const S=require('./app/stories.js');
assert.strictEqual(S.length,9);
for(const s of S){
  assert(s.id.startsWith('story-')&&s.name&&s.icon&&s.who&&s.talk.length>=4,s.id);
  s.uses.forEach(u=>assert(L.some(l=>l.id===u),s.id+' uses '+u));
  s.talk.forEach(t=>{assert(t.say&&t.en&&t.choices.length);t.choices.forEach((c,i)=>{
    assert(c.length===4&&c.every(Boolean));
    assert.strictEqual(bestMatch([c[0]],t.choices.map(x=>x[0])),i,c[0]);});});
}
assert(!/\?\.|\?\?/.test(require('fs').readFileSync(__dirname+'/app/stories.js','utf8')));
// Words one letter apart are not each other.
for(const [a,b] of [['kami','kama'],['tayo','kayo'],['sila','siya']])assert(!heardMatches([a],b)&&!heardMatches([b],a),a+b);
// The leading "yes" is optional.
assert.strictEqual(bestMatch(['gutom na po ako'],S[0].talk[3].choices.map(c=>c[0])),0);
assert.strictEqual(bestMatch(['may ate ako'],L[1].talk[1].choices.map(c=>c[0])),1);
assert(!heardMatches(['hindi gutom na ako'],'Opo, gutom na ako'));
// Nothing spoken aloud carries a picture.
for(const t of S.concat(L).flatMap(x=>x.talk))for(const line of [t.say,...t.choices.flatMap(c=>[c[0],c[2]])])
  assert(!/\p{Extended_Pictographic}/u.test(line),line);
// From version 1.1: key-word answers, picture hints, wrong answers, mixed-in questions.
const {hint,right,answerIndex,talkSet}=require('./app/logic.js');
assert.strictEqual(hint(L[4].words,'Gusto ko po ng manok.'),'🍗');
assert.strictEqual(hint(L[2].words,'Walong taon na po ako.'),null);
assert.strictEqual(right(L[2].talk[1].choices).length,1,'three eyes is wrong');
const food=L[4],eat=food.talk[1].choices;
assert.strictEqual(answerIndex(['manok po'],eat,food.words),0,'the key word alone answers');
assert.strictEqual(answerIndex(['isda'],eat,food.words),1);
assert.strictEqual(answerIndex(['saging po'],eat,food.words),-1);
assert.strictEqual(answerIndex(['may ate po'],L[1].talk[1].choices,L[1].words),1);
assert.strictEqual(answerIndex(['hindi mabuti'],L[0].talk[1].choices,L[0].words),-1);
assert.strictEqual(answerIndex(['oo tara'],S[3].talk[0].choices),0,'stories have no word list');
assert.strictEqual(talkSet(L,0,{}).length,L[0].talk.length);
assert.deepStrictEqual(talkSet(L,3,{greet:1,family:1,numbers:1}).map(q=>q.lesson.id),['colors','colors','colors','numbers','family']);
console.log('OK');
