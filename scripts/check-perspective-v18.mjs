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
 await page.evaluate(async()=>{for(const img of document.querySelectorAll('.pav18 img')){img.loading='eager';await img.decode().catch(()=>{})}await document.fonts.ready});
 const sizes=await page.evaluate(()=>({inner:innerWidth,scroll:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,images:[...document.querySelectorAll('.pav18 img')].map(i=>({url:i.getAttribute('src'),ok:i.complete&&i.naturalWidth>0})),kickers:[...document.querySelectorAll('.p18-kicker')].map(x=>x.textContent)}));
 console.log(JSON.stringify({width,...sizes}));
 await page.screenshot({path:'perspective-review/'+width+'-full.png',fullPage:true,animations:'disabled'});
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
}finally{await browser.close()}
