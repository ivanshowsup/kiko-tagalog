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
assert.strictEqual(L.length,7);
for(const l of L){
  assert(l.id&&l.name&&l.icon&&l.goal&&l.words.length>=5&&l.talk.length>=3,l.id);
  l.words.forEach(w=>assert(w.length===3&&w.every(Boolean),l.id+w));
  assert.strictEqual(new Set(l.words.map(w=>w[2])).size,l.words.length,'pictures differ in '+l.id);
  l.talk.forEach(t=>{assert(t.say&&t.en&&t.choices.length);t.choices.forEach((c,i)=>{
    assert(c.length===4&&c.every(Boolean));
    assert.strictEqual(bestMatch([c[0]],t.choices.map(x=>x[0])),i,c[0]);});});
}
// Words and numbers that differ by one letter are different answers.
assert(!heardMatches(['lola'],'Lolo'),'grandma is not grandpa');
assert(!heardMatches(['lolo'],'Lola'),'grandpa is not grandma');
assert(!heardMatches(['si lolo po'],'Si Lola po'));
const ages=L[2].talk[0].choices.map(c=>c[0]); // eight, seven, nine
for(const h of ['6 taon na po ako','anim na taon na po ako','10 taon na po ako','sampung taon na po ako'])
  assert.strictEqual(bestMatch([h],ages),-1,h);
assert.strictEqual(bestMatch(['9 na taon na po ako'],ages),2);
assert.strictEqual(bestMatch(['siyam na taon na ako'],ages),2);
assert(heardMatches(['isang pusa po'],'Pusa po'),'extra number words ok');
assert(!heardMatches(['hindi mabuti'],'Mabuti po'),'"not fine" is not "fine"');
assert(heardMatches(['lola lola'],'Lola'),'repeating is fine');
assert(heardMatches(['dalawa dalawa'],'Dalawa'));
assert.strictEqual(bestMatch(['hindi po busog pa ako'],L[4].talk[0].choices.map(c=>c[0])),1,'a no answer may start with hindi');
assert.strictEqual(bestMatch(['hindi po wala'],L[1].talk[1].choices.map(c=>c[0])),2);
console.log('OK');
