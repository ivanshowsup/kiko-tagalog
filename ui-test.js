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
async function levelOne(p,l){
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
