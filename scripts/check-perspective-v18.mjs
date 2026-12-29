import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
await mkdir('perspective-review',{recursive:true});
const browser=await chromium.launch({headless:true});
try{
for(const width of [1440,390]){
 const page=await browser.newPage({viewport:{width,height:width===1440?900:844},reducedMotion:'reduce',deviceScaleFactor:1,isMobile:width===390,hasTouch:width===390});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:4173/portfolio/#/works/perspective-ads',{waitUntil:'networkidle'});
 await page.locator('.pav18 h1').waitFor();
 if(await page.locator('.p18-generated-title').count()){
  assert.equal(await page.locator('.p18-generated-title').textContent(),'Perspective Ads');
  assert.equal(await page.locator('.p18-copy-first img').getAttribute('alt'),'一歩ずれると、');
  assert.equal(await page.locator('.p18-copy-second img').getAttribute('alt'),'広告の奥が見える。');
  for(const [sel,alt] of [['.p18-oneway-art','一方通行'],['.p18-unneeded-art','いらない。'],['.p18-shift-art','SHIFT賞'],['.p18-reward-art','特典'],['.p18-observation-heading img','街中の広告を'],['.p18-system-heading img','人の位置を、'],['.p18-production-heading img','広告の制作から、'],['.p18-future-heading img','隠れているかも。']]) assert.equal(await page.locator(sel).first().getAttribute('alt'),alt);
 }
 await page.evaluate(async()=>{for(const img of document.querySelectorAll('.pav18 img')){img.loading='eager';await img.decode().catch(()=>{})}await document.fonts.ready});
 const sizes=await page.evaluate(()=>({inner:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,images:[...document.querySelectorAll('.pav18 img')].map(i=>({url:i.getAttribute('src'),ok:i.complete&&i.naturalWidth>0})),kickers:[...document.querySelectorAll('.p18-kicker')].map(x=>x.textContent)}));
 console.log(JSON.stringify({width,...sizes}));
 await page.screenshot({path:'perspective-review/'+width+'-full.png',fullPage:true,animations:'disabled'});
 for(const [name,sel] of [['hero','.p18-hero'],['problem','.p18-problem-inspiration'],['experience','.p18-experience'],['award','.p18-presentation'],['observation','.p18-observation'],['system','.p18-system'],['production','.p18-development'],['future','.p18-future']]){
  await page.locator(sel).screenshot({path:'perspective-review/'+width+'-'+name+'.png',animations:'disabled'});
 }
 assert(sizes.scroll<=sizes.inner,'horizontal overflow');
 assert(sizes.images.every(i=>i.ok),'failed image');
 assert.equal(sizes.kickers.length,8);
 await page.getByRole('button',{name:'作品の仕組みを体験する'}).click();
 const range=page.locator('#p18-view');
 assert.equal(await page.locator('#pa-experience').evaluate(el=>document.activeElement===el),true);
 for(const [name,value] of [['左（特典）','-100'],['右（断面）','100'],['正面に戻す','0']]){
   await page.getByRole('button',{name,exact:true}).click();
   assert.equal(await range.inputValue(),value);
   await page.screenshot({path:'perspective-review/'+width+'-view-'+value+'.png'});
 }
 await range.focus();await range.press('Home');assert.equal(await range.inputValue(),'-100');await range.press('End');assert.equal(await range.inputValue(),'100');
 assert.equal(await page.locator('.p18-panel').first().evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
 await page.getByRole('button',{name:'発表映像を見る',exact:false}).click();
 assert((await page.locator('.p18-video iframe').getAttribute('src')).includes('start=8757&end=8937'));
 assert(await page.getByRole('link',{name:'YouTubeで見る',exact:false}).isVisible());
 assert.deepEqual(errors,[]);
 await page.close();
}
 const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
 await page.goto('http://127.0.0.1:4173/portfolio/#/works/perspective-ads',{waitUntil:'domcontentloaded'});
 const hero=page.locator('.p18-hero'), deck=page.locator('.p18-hero-deck');
 await hero.waitFor();
 await deck.evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished.catch(()=>{}))));
 const before=await deck.evaluate(el=>getComputedStyle(el).transform);
 const rect=await hero.boundingBox();
 await page.mouse.move(rect.x+rect.width*.8,rect.y+rect.height*.45);
 await page.waitForFunction(()=>document.querySelector('.p18-hero').style.getPropertyValue('--deckx')!=='');
 await page.waitForFunction(before=>getComputedStyle(document.querySelector('.p18-hero-deck')).transform!==before,before);
 await page.mouse.move(1,1);
 await page.waitForFunction(()=>document.querySelector('.p18-hero').style.getPropertyValue('--deckx')==='');
 await page.reload({waitUntil:'domcontentloaded'});
 await hero.waitFor();
 assert.equal(await page.locator('.pav18').evaluate(el=>el.classList.contains('p18-enter')),false);
 await page.getByRole('button',{name:'作品の仕組みを体験する'}).click();
 await page.locator('.p18-stage').scrollIntoViewIfNeeded();
 const stage=await page.locator('.p18-stage').boundingBox();
 await page.mouse.move(stage.x+stage.width*.3,stage.y+stage.height*.45);
 await page.mouse.down();await page.mouse.move(stage.x+stage.width*.8,stage.y+stage.height*.45,{steps:10});await page.mouse.up();
 assert(Number(await page.locator('#p18-view').inputValue())>35,'desktop drag failed');
 await page.close();
}finally{await browser.close()}
