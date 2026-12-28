const assert=require('assert');
const {bestMatch,heardMatches,stars,load,openLevel,passLevel,today,miss,recall,due,findItem,hint,talkSet,right}=require('./app/logic.js');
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
assert.strictEqual(L.length,7);
for(const l of L){
  assert(l.id&&l.name&&l.icon&&l.goal&&l.words.length>=5&&l.talk.length>=3,l.id);
  l.words.forEach(w=>assert(w.length===3&&w.every(Boolean),l.id+w));
  assert.strictEqual(new Set(l.words.map(w=>w[2])).size,l.words.length,'pictures differ in '+l.id);
  l.talk.forEach(t=>{assert(t.say&&t.en&&t.choices.length);t.choices.forEach((c,i)=>{
    assert((c.length===4||c.length===5)&&c.slice(0,4).every(Boolean));
    assert.strictEqual(bestMatch([c[0]],t.choices.map(x=>x[0])),i,c[0]);});});
}
let s=load(null,'{"greet":3}');
assert.strictEqual(s.passed.greet,1); assert.strictEqual(s.stars.greet,3);
assert.strictEqual(openLevel(s,'greet'),2); assert.strictEqual(openLevel(s,'family'),1);
passLevel(s,'greet',3); passLevel(s,'greet',1); assert.strictEqual(s.passed.greet,3);
assert.strictEqual(openLevel(s,'greet'),3);
const fresh={passed:{},stars:{},review:{},day:''};
assert.deepStrictEqual(load('{bad','{bad'),fresh);
assert.deepStrictEqual(load('null','null'),fresh);
assert.strictEqual(load('{bad','{"food":2}').stars.food,2,'corrupt progress keeps stars');
assert.strictEqual(today(new Date(2026,0,2,0,30)),'2026-01-02');

s=load(null,null);
miss(s,'b','2026-01-02'); miss(s,'a','2026-01-01');
assert.deepStrictEqual(due(s,'2026-01-03'),['a','b'],'oldest first');
recall(s,'a','2026-01-03'); assert.deepStrictEqual(due(s,'2026-01-03'),['b']);
recall(s,'a','2026-01-03'); assert(s.review.a,'same day counts once');
recall(s,'a','2026-01-04'); assert(!s.review.a,'retired');
miss(s,'b','2026-01-05'); assert.strictEqual(s.review.b.added,'2026-01-02'); assert.deepStrictEqual(s.review.b.good,[]);
recall(s,'zzz','2026-01-05'); assert(!s.review.zzz);
for(let i=0;i<9;i++)miss(s,'k'+i,'2026-01-06'); assert.strictEqual(due(s,'2026-01-07').length,5);

assert.strictEqual(findItem(L,'food|w|Manok').word[2],'🍗');
assert.strictEqual(findItem(L,'food|t|Gutom ka na ba?').talk.en,'Are you hungry?');
assert.strictEqual(findItem(L,'food|w|Gone'),null);
assert.strictEqual(findItem(L,'gone|t|x'),null);
assert.strictEqual(hint(L[4].words,'Gusto ko po ng manok.'),'🍗');
assert.strictEqual(hint(L[2].words,'Walong taon na po ako.'),null);
assert.strictEqual(talkSet(L,0,s).length,L[0].talk.length);
s.passed={greet:1,family:1,numbers:1};
assert.deepStrictEqual(talkSet(L,3,s).map(q=>q.lesson.id),['colors','colors','colors','numbers','family']);
assert.strictEqual(right(L[2].talk[1].choices).length,1,'three eyes is wrong');
console.log('OK');
