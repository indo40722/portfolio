import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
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
  assert.equal(await page.locator('.p18-copy-first').textContent(),'一歩ずれると、');
  assert.equal(await page.locator('.p18-copy-second').textContent(),'広告の奥が見える。');
  for(const [sel,part] of [['.p18-problem-lettering','一方通行'],['.p18-ex-lettering','いらない。'],['.p18-shift-art','SHIFT賞'],['.p18-reward strong','特典'],['.p18-observation-heading','街中の広告を'],['.p18-system-heading','人の位置を、'],['.p18-production-heading','広告の制作から、'],['.p18-future-heading','隠れているかも。']]) assert((await page.locator(sel).first().textContent()).includes(part),'Missing heading '+part);
  assert.equal(await page.locator('.p18-art-heading img').count(),0,'section headings should be selectable text');
 }
 await page.waitForFunction(()=>[...document.querySelectorAll('.pav18 img')].every(i=>i.complete&&i.naturalWidth>0),{},{timeout:20000}); await page.evaluate(()=>document.fonts.ready);
 const sizes=await page.evaluate(()=>({inner:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,images:[...document.querySelectorAll('.pav18 img')].map(i=>({url:i.getAttribute('src'),ok:i.complete&&i.naturalWidth>0})),kickers:[...document.querySelectorAll('.p18-kicker')].map(x=>x.textContent)}));
 const visualBounds=await page.evaluate(()=>{const hero=document.querySelector('.p18-hero').getBoundingClientRect(),caption=document.querySelector('.p18-hero-copy>strong').getBoundingClientRect(),stage=document.querySelector('.p18-stage').getBoundingClientRect(),reward=document.querySelector('.p18-reward strong').getBoundingClientRect();return {heroBottom:hero.bottom,captionBottom:caption.bottom,stageLeft:stage.left,stageRight:stage.right,rewardLeft:reward.left,rewardRight:reward.right}});
 assert(visualBounds.captionBottom<=visualBounds.heroBottom-8,'hero award caption clipped '+JSON.stringify(visualBounds));
 if(width===1440)assert(visualBounds.rewardLeft>=visualBounds.stageLeft&&visualBounds.rewardRight<=visualBounds.stageRight,'desktop reward label clipped '+JSON.stringify(visualBounds));
 console.log('PASS visual bounds '+width+' '+JSON.stringify(visualBounds));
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
 await page.locator('.p18-video iframe').waitFor({state:'visible'});
 assert((await page.locator('.p18-video iframe').getAttribute('src')).includes('start=8757&end=8937'));
 assert(await page.getByRole('link',{name:'YouTubeで見る',exact:false}).isVisible());
 assert.deepEqual(errors,[]);
 await page.close();
}
 const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference',recordVideo:{dir:'perspective-review',size:{width:1440,height:900}}});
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
 await page.mouse.down();
 assert.equal(await page.locator('.p18-stage').getAttribute('data-dragging'),'true');
 assert.equal(await page.locator('.p18-panel').first().evaluate(el=>getComputedStyle(el).transitionDuration),'0s','drag must track directly');
 await page.mouse.move(stage.x+stage.width*.8,stage.y+stage.height*.45,{steps:10});
 assert(Number(await page.locator('#p18-view').inputValue())>35,'desktop drag failed');
 await page.locator('.p18-stage').screenshot({path:'perspective-review/1440-direct-drag.png',animations:'disabled'});
 await page.mouse.up();
 assert.equal(await page.locator('.p18-stage').getAttribute('data-dragging'),null);
 assert.notEqual(await page.locator('.p18-panel').first().evaluate(el=>getComputedStyle(el).transitionDuration),'0s','release restores eased selection');
 console.log('PASS desktop direct manipulation and release');
 await page.getByRole('button',{name:'左（特典）',exact:true}).click();
 await page.waitForTimeout(650);
 await page.getByRole('button',{name:'正面に戻す',exact:true}).click();
 await page.waitForTimeout(650);
 const pcVideo=page.video(); await page.close();
 await pcVideo.saveAs('perspective-review/pc-motion.webm'); await pcVideo.delete();

 // Touch dragging uses Chromium touch events; vertical pan remains a browser gesture.
 const touch=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'no-preference',recordVideo:{dir:'perspective-review',size:{width:390,height:844}}});
 await touch.goto('http://127.0.0.1:4173/portfolio/#/works/perspective-ads',{waitUntil:'domcontentloaded'});
 await touch.locator('.p18-stage').scrollIntoViewIfNeeded();
 const touchStage=await touch.locator('.p18-stage').boundingBox();
 const cdp=await touch.context().newCDPSession(touch);
 const tx=touchStage.x+touchStage.width*.22,ty=touchStage.y+touchStage.height*.5;
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:tx,y:ty}]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:touchStage.x+touchStage.width*.82,y:ty}]});
 await touch.waitForFunction(()=>Number(document.querySelector('#p18-view').value)>35);
 assert.equal(await touch.locator('.p18-panel').first().evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await touch.waitForFunction(()=>!document.querySelector('.p18-stage').hasAttribute('data-dragging'));
 await touch.locator('.p18-stage').screenshot({path:'perspective-review/390-touch-drag.png',animations:'disabled'});
 assert((await touch.locator('.p18-stage').evaluate(el=>getComputedStyle(el).touchAction)).includes('pan-y'),'native vertical pan must remain available');
 // Real vertical gesture through the stage, not a computed CSS-only check.
 const y0=await touch.evaluate(()=>scrollY);
 const oldView=await touch.locator('#p18-view').inputValue();
 const b=await touch.locator('.p18-stage').boundingBox();
 const vx=b.x+b.width*.5,vy=b.y+b.height*.75;
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:vx,y:vy}]});
 for(let i=1;i<=8;i++) await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:vx,y:vy-i*18}]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await touch.waitForFunction(y=>scrollY>y+40,y0,{timeout:5000});
 assert.equal(await touch.locator('#p18-view').inputValue(),oldView,'vertical scroll must not change view');
 assert.equal(await touch.locator('.p18-stage').getAttribute('data-dragging'),null);
 console.log('PASS touch vertical scroll and view preservation');
 const touchVideo=touch.video(); await touch.close();
 await touchVideo.saveAs('perspective-review/mobile-motion.webm'); await touchVideo.delete();
 console.log('PASS touch direct manipulation and release');

 // External-player playback probe; a network/third-party failure is reported separately, not disguised as a pass.
 const videoResults=[];
 for(const [label,selector] of [['case','.p18-example iframe'],['presentation','.p18-video iframe']]){
  const p=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const result={label,playing:false,reason:'not verified'};
  try{
   await p.goto('http://127.0.0.1:4173/portfolio/#/works/perspective-ads',{waitUntil:'domcontentloaded'});
   const iframe=p.locator(selector); await iframe.waitFor({timeout:10000}); await iframe.scrollIntoViewIfNeeded();
   result.src=await iframe.getAttribute('src');
   const f=p.frameLocator(selector);
   const play=f.locator('.ytp-large-play-button');
   // Wait for the official player's overlay rather than clicking an underlying video while it is covered.
   await play.waitFor({state:'visible',timeout:15000});
   await play.click({timeout:10000});
   const v=f.locator('video').first();
   const first=await v.evaluate(el=>({time:el.currentTime,paused:el.paused}));
   result.first=first;
   const deadline=Date.now()+12000;
   let last=first;
   while(Date.now()<deadline){
    await p.waitForTimeout(500);
    last=await v.evaluate(el=>({time:el.currentTime,paused:el.paused,ready:el.readyState}));
    if(!last.paused&&last.time-first.time>.5)break;
   }
   result.last=last;
   result.playing=!last.paused&&last.time-first.time>.5;
   result.reason=result.playing?'time advanced':'no sustained playback';
   if(!result.playing)result.playerMessage=(await f.locator('body').innerText({timeout:3000})).slice(0,400);
  }catch(e){result.reason=String(e).slice(0,450)}
  finally{await p.screenshot({path:'perspective-review/video-'+label+'.png'}).catch(()=>{});await p.close();}
  videoResults.push(result);console.log('EXTERNAL VIDEO '+JSON.stringify(result));
 }
 await writeFile('perspective-review/video-probe.json',JSON.stringify(videoResults,null,2));

 // Intermediate/small screen check and a second engine. The device test uses emulation, not a physical phone.
 for(const width of [320,768,1024]){
  const p=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce'});
  await p.goto('http://127.0.0.1:4173/portfolio/#/works/perspective-ads',{waitUntil:'domcontentloaded'});
  await p.locator('.pav18 h1').waitFor();
  await p.waitForFunction(()=>[...document.querySelectorAll('.pav18 img')].every(i=>i.complete&&i.naturalWidth>0),{},{timeout:20000}); await p.evaluate(()=>document.fonts.ready);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow at '+width);
  assert(await p.locator('.p18-art-heading').evaluateAll(els=>els.every(e=>e.scrollWidth<=e.clientWidth+1)),'heading overflow at '+width);
  await p.screenshot({path:'perspective-review/'+width+'-full.png',fullPage:true,animations:'disabled'});
  await p.getByRole('button',{name:'作品の仕組みを体験する'}).click();
  await p.getByRole('button',{name:'左（特典）',exact:true}).click();
  assert.equal(await p.locator('#p18-view').inputValue(),'-100');
  await p.close();
 }
 const safari=await webkit.launch({headless:true});
 try{
  for(const width of [390,1440]){
   const p=await safari.newPage({viewport:{width,height:844},reducedMotion:'reduce',hasTouch:width===390});
   const errs=[];p.on('pageerror',e=>errs.push(e.message));
   await p.goto('http://127.0.0.1:4173/portfolio/#/works/perspective-ads',{waitUntil:'domcontentloaded'});
   await p.locator('.pav18 h1').waitFor();
   await p.waitForFunction(()=>[...document.querySelectorAll('.pav18 img')].every(i=>i.complete&&i.naturalWidth>0),{},{timeout:20000}); await p.evaluate(()=>document.fonts.ready);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'WebKit overflow at '+width);
   assert(await p.locator('.pav18 img').evaluateAll(imgs=>imgs.every(i=>i.complete&&i.naturalWidth>0)),'WebKit image load');
   await p.screenshot({path:'perspective-review/webkit-'+width+'-full.png',fullPage:true,animations:'disabled'});
   await p.getByRole('button',{name:'作品の仕組みを体験する'}).click();
   for(const [name,value] of [['左（特典）','-100'],['右（断面）','100'],['正面に戻す','0']]){
    await p.getByRole('button',{name,exact:true}).click();assert.equal(await p.locator('#p18-view').inputValue(),value);
   }
   assert.deepEqual(errs,[]);
   await p.close();
  }
 }finally{await safari.close()}
}finally{await browser.close()}
