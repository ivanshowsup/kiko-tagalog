// Screen check in Chromium with a stand-in for the phone's voice and mic: node ui-test.js
const assert=require('assert'),path=require('path');
const {chromium}=require('playwright');
const L=require('./app/lessons.js');
const URL_='file://'+path.join(__dirname,'app/index.html');
const stub=()=>{window.Kiko={spoken:[],speak(t){this.spoken.push(t)},stop(){},voiceOk:()=>true,
  listen(){if(window.__hold)return;setTimeout(()=>window.__error?onSpeechError(window.__error):onHeard(window.__heard||[]),0)}}};
const errors=[];
let browser;
async function open(saved={}){
  const p=await (await browser.newContext({viewport:{width:400,height:800}})).newPage();
  p.setDefaultTimeout(5000);
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(stub);
  await p.goto(URL_);
  await p.evaluate(s=>{for(const k in s)localStorage.setItem(k,s[k])},saved);
  await p.reload();
  return p;
}
const progress=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('progress')));
const text=p=>p.innerText('#app');
const say=async(p,heard)=>{await p.evaluate(h=>{window.__heard=[h]},heard);await p.click('.mic, button.say:not(.hear)');await p.waitForTimeout(30)};
const lessonButton=(p,i)=>p.locator('.lesson').nth(i).click();

// Plays level 1 to the end, returning the sentences taught.
async function levelOneToTalk(p,l){
  const taught=[];
  while(await p.locator('.card').count()){
    if(await p.locator('.card.sentence').count())taught.push(await p.innerText('.card b'));
    await p.click('.go');
  }
  for(let i=0;i<l.words.length;i++){
    const want=(await p.innerText('button.hear')).replace('🔊','').trim();
    await p.click(`.pick[aria-label="${l.words.find(w=>w[0]===want)[1]}"]`);
    if(i<l.words.length-1)await p.waitForFunction(w=>!document.querySelector('button.hear').innerText.includes(w),want);
  }
  await p.waitForSelector('.choice');
  return taught;
}
async function levelOne(p,l){
  const taught=await levelOneToTalk(p,l);
  for(let i=0;i<l.talk.length;i++){await p.locator('.choice').first().click();await p.click('.go')}
  return taught;
}

const tests={
  async 'level 1 teaches words then sentences and opens level 2'(){
    const p=await open();
    assert.strictEqual(await p.locator('.lesson').count(),7);
    await lessonButton(p,0);
    assert((await text(p)).includes(L[0].words[0][0]));
    await say(p,'aso');
    assert((await progress(p)).review['greet|w|Magandang umaga'],'failed say is remembered');
    const taught=await levelOne(p,L[0]);
    assert.deepStrictEqual(taught,L[0].talk.flatMap(t=>t.choices.map(c=>c[0])));
    assert.strictEqual((await progress(p)).passed.greet,1);
    await p.click('.go');
    await lessonButton(p,0);
    assert.strictEqual(await p.locator('.level').count(),3);
    assert(await p.locator('.level').nth(1).isEnabled());
    assert(await p.locator('.level').nth(2).isDisabled());
  },
  async 'level 2 shows hints, not answers, and passes when all are said'(){
    const p=await open({progress:JSON.stringify({passed:{greet:1}})});
    await lessonButton(p,0);await p.locator('.level').nth(1).click();
    for(const t of L[0].talk){
      const seen=await text(p);
      assert(seen.includes(t.say)&&seen.includes(t.en),'question and its English');
      for(const c of t.choices)assert(!seen.includes(c[0].replace(/[.!]$/,'')),'no answer shown: '+c[0]);
      assert.strictEqual(await p.locator('.hint').count(),t.choices.length);
      await say(p,t.choices[0][0]);
      assert((await text(p)).includes(t.choices[0][2]));
      await p.click('.go');
    }
    assert((await text(p)).includes('Level 2 done'));
    assert.strictEqual((await progress(p)).passed.greet,2);
  },
  async 'level 3 has no hints or English and mixes earlier lessons'(){
    const p=await open({progress:JSON.stringify({passed:{greet:1,family:2}})});
    await lessonButton(p,1);await p.locator('.level').nth(2).click();
    const all=[...L[1].talk,...L[0].talk];
    for(let i=0;i<L[1].talk.length+1;i++){
      const asked=await p.innerText('.kiko b');
      const t=all.find(q=>q.say===asked);
      assert(!(await text(p)).includes(t.en));
      assert.strictEqual(await p.locator('.hint').count(),0);
      await say(p,t.choices[0][0]);await p.click('.go');
    }
    assert.strictEqual((await progress(p)).passed.family,3);
  },
  async 'help shows the answers and the level is not passed'(){
    const p=await open({progress:JSON.stringify({passed:{greet:1}})});
    await lessonButton(p,0);await p.locator('.level').nth(1).click();
    for(const t of L[0].talk){
      await p.click('.help');
      assert((await text(p)).includes(t.choices[0][0]));
      assert((await p.evaluate(()=>Kiko.spoken.at(-1))).includes(t.choices[0][0]));
      await say(p,t.choices[0][0]);await p.click('.go');
    }
    assert((await text(p)).includes('without help'));
    const s=await progress(p);
    assert.strictEqual(s.passed.greet,1);
    assert(s.review['greet|t|Kumusta ka?']);
  },
  async 'unmatched speech and wrong facts keep the question up'(){
    const p=await open({progress:JSON.stringify({passed:{numbers:1}})});
    await lessonButton(p,2);await p.locator('.level').nth(1).click();
    await say(p,'saging');
    assert((await text(p)).includes(L[2].talk[0].say));
    assert.deepStrictEqual((await progress(p)).review,{});
    await say(p,L[2].talk[0].choices[0][0]);await p.click('.go');
    await say(p,'Tatlo po');
    assert((await text(p)).includes('Hala! Dalawa lang!'));
    assert((await text(p)).includes(L[2].talk[1].say));
    assert.strictEqual(await p.locator('.go').count(),0);
    assert((await progress(p)).review['numbers|t|Ilan ang mata mo?']);
  },
  async 'a broken mic lets the kid tap picture hints'(){
    for(const why of ['denied','unavailable','error']){
      const p=await open({progress:JSON.stringify({passed:{greet:2}})});
      await lessonButton(p,0);await p.locator('.level').nth(2).click();
      for(let i=0;i<L[0].talk.length;i++){
        await p.evaluate(w=>{window.__error=w},why);
        await p.click('.mic');await p.locator('button.hint').first().click();await p.click('.go');
      }
      assert.strictEqual((await progress(p)).passed.greet,3,why);
    }
  },
  async 'a late mic result after help or home changes nothing'(){
    const p=await open({progress:JSON.stringify({passed:{greet:1}})});
    await lessonButton(p,0);await p.locator('.level').nth(1).click();
    await p.evaluate(()=>{window.__hold=true});
    await p.click('.mic');await p.click('.help');
    await p.evaluate(()=>onHeard(['Magandang umaga po']));
    assert.strictEqual(await p.locator('.go').count(),0);
    await p.click('.mic');await p.click('.home');
    await p.evaluate(()=>onHeard(['Magandang umaga po']));
    assert.strictEqual(await p.locator('.lesson').count(),7);
  },
  async 'a daily review brings back at most 5 missed items'(){
    const item=added=>({added,good:[]});
    const review={'food|w|Gone':item('2020-01-01'),'food|w|Manok':item('2020-01-02'),'greet|t|Kumusta ka?':item('2020-01-03')};
    for(const w of ['Isda','Saging','Mangga','Gatas','Kanin'])review['food|w|'+w]=item('2020-02-01');
    const p=await open({progress:JSON.stringify({review,day:'2020-03-01'})});
    let seen=await text(p);
    assert(seen.includes('🍗')&&!seen.includes('Manok')&&!seen.includes('Chicken'),'picture only');
    await say(p,'Manok');
    assert((await text(p)).includes('Manok'));
    await p.click('.go');
    assert((await text(p)).includes('Kumusta ka?'));
    assert.strictEqual(await p.locator('.hint').count(),2);
    await say(p,'Mabuti po');await p.click('.go');
    await p.click('.help');assert((await text(p)).includes('Isda'));await p.click('.go');
    await p.evaluate(()=>{window.__error='denied'});
    await p.click('.mic');await p.locator('.pick',{hasText:'Saging'}).click();await p.click('.go');
    await p.evaluate(()=>{window.__error=null});
    await say(p,'Mangga');await p.click('.go');
    assert.strictEqual(await p.locator('.lesson').count(),7,'ends on the map after 5');
    const s=await progress(p);
    assert.strictEqual(s.review['food|w|Manok'].good.length,1);
    assert.strictEqual(s.review['food|w|Isda'].good.length,0);
    await p.reload();
    assert.strictEqual(await p.locator('.lesson').count(),7,'once a day');
  },
  async 'Home leaves the review and no items means no review'(){
    const p=await open({progress:JSON.stringify({review:{'food|w|Manok':{added:'2020-01-01',good:[]}}})});
    await p.click('.home');
    await p.evaluate(()=>onVoice(true));
    assert.strictEqual(await p.locator('.lesson').count(),7);
    const q=await open({progress:JSON.stringify({review:{'food|w|Gone':{added:'2020-01-01',good:[]}}})});
    assert.strictEqual(await q.locator('.lesson').count(),7);
  },
  async 'English hints are reading-sized'(){
    const p=await open({progress:JSON.stringify({passed:{food:1}})});
    await lessonButton(p,4);await p.locator('.level').nth(1).click();
    assert(await p.locator('.hint').first().evaluate(e=>parseFloat(getComputedStyle(e).fontSize)<=22));
  },
  async 'the review opens when a new day is first seen on the map'(){
    const p=await open();
    await p.click('.info');
    await p.evaluate(()=>{state.day='2020-01-01';state.review={'food|w|Manok':{added:'2020-01-01',good:[]}}});
    await p.click('.home');
    assert((await text(p)).includes('Ano ito?'));
  },
  async 'without a mic a word is reviewed by tapping it'(){
    const review={'food|w|Manok':{added:'2020-01-01',good:[]},'food|w|Isda':{added:'2020-01-02',good:[]}};
    const p=await open({progress:JSON.stringify({review})});
    await p.evaluate(()=>{window.__error='denied'});
    await p.click('.mic');
    await p.waitForSelector('.pick');
    assert.strictEqual(await p.locator('.pick').count(),3);
    await p.locator('.pick',{hasText:'Manok'}).click();
    assert((await text(p)).includes('Manok = Chicken'));
    assert.strictEqual((await progress(p)).review['food|w|Manok'].good.length,1);
    await p.click('.go');await p.click('.mic');
    await p.locator('.pick').filter({hasNotText:'Isda'}).first().click();
    assert((await text(p)).includes('Isda = Fish'));
    assert.strictEqual((await progress(p)).review['food|w|Isda'].good.length,0);
  },
  async 'tapping Talk twice starts the mic once, and a silent mic can be retried'(){
    const p=await open({progress:JSON.stringify({passed:{greet:1}})});
    await lessonButton(p,0);await p.locator('.level').nth(1).click();
    await p.evaluate(()=>{window.__hold=true;window.__n=0;const f=Kiko.listen;Kiko.listen=()=>{window.__n++;f()}});
    await p.click('.mic');await p.click('.mic');
    assert.strictEqual(await p.evaluate(()=>window.__n),1);
    await p.evaluate(()=>{const t=Date.now();Date.now=()=>t+9000});
    await p.click('.mic');
    assert.strictEqual(await p.evaluate(()=>window.__n),2);
  },
  async 'the review question is spoken again once the voice is ready'(){
    const p=await open({progress:JSON.stringify({review:{'food|w|Manok':{added:'2020-01-01',good:[]}}})});
    await p.evaluate(()=>{Kiko.spoken.length=0;onVoice(true)});
    assert.deepStrictEqual(await p.evaluate(()=>Kiko.spoken),['Ano ito?']);
  },
  async 'a short answer is accepted in levels 1 and 2'(){
    const p=await open({progress:JSON.stringify({passed:{food:1}})});
    await lessonButton(p,4);await p.locator('.level').nth(1).click();
    await say(p,'Opo');
    assert.strictEqual(await p.locator('.go').count(),0);
    await say(p,'gutom na ako, opo');assert.strictEqual(await p.locator('.go').count(),0);
    await say(p,L[4].talk[0].choices[0][0]);await p.click('.go');
    await say(p,'Manok po');
    assert((await text(p)).includes('Masarap ang manok!'));
    await p.click('.home');await lessonButton(p,4);await p.locator('.level').nth(0).click();
    await levelOneToTalk(p,L[4]);
    await p.locator('.choice').first().click();await p.click('.go');
    await say(p,'Manok po');
    assert((await text(p)).includes('Masarap ang manok!'));
  },
  async 'corrupt saved data opens fresh'(){
    const p=await open({progress:'{bad',stars:'{"food":2}'});
    assert.strictEqual(await p.locator('.lesson').count(),7);
    assert.strictEqual((await progress(p)).stars.food,2);
  },
};

(async()=>{
  browser=await chromium.launch();
  let failed=0;
  for(const [name,run] of Object.entries(tests)){
    try{errors.length=0;await run();assert.deepStrictEqual(errors,[])}
    catch(e){failed++;console.log('FAIL',name,'\n ',e.message.split('\n').slice(0,4).join('\n  '))}
  }
  await browser.close();
  if(failed)process.exit(1);
  console.log('OK');
})();
