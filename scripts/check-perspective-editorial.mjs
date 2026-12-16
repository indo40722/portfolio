import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
await mkdir('perspective-preview',{recursive:true});
for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
 const browser=await launcher.launch();
 try{
  for(const width of [320,390,768,1440,2560]){
   const page=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:1});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:4173/portfolio/#/works/perspective-ads',{waitUntil:'domcontentloaded'});
   await page.locator('.pa-hero-art').waitFor();
   await page.locator('.pa-story img').evaluateAll(async imgs=>{for(const img of imgs){img.loading='eager';if(img.closest('.presentation-cover'))continue;await img.decode();}});
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow '+width);
   const metrics=await page.locator('.pa-hero-copy h1').evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth,ratio:el.closest('.pa-shell').getBoundingClientRect().width/innerWidth}));
   assert(metrics.scroll<=metrics.width+2,'heading overflow '+JSON.stringify(metrics));
   if(width>=1440)assert(metrics.ratio>=.65,'desktop content too narrow');
   if(width===390||width===1440||width===2560){await page.screenshot({path:'perspective-preview/'+engine+'-'+width+'.png',fullPage:true});await page.screenshot({path:'perspective-preview/'+engine+'-'+width+'-hero.png'});}
   await page.getByRole('button',{name:'作品の仕組みを体験する'}).click();
   assert(await page.locator('#pa-experience').evaluate(el=>document.activeElement===el));
   const slider=page.locator('#pa-view');
   await slider.focus();await slider.press('Home');
   await page.getByText('広告の奥にある特典を発見。',{exact:true}).waitFor();
   await slider.press('End');
   await page.getByText('断面写真から、商品の新しい情報を発見。',{exact:true}).waitFor();
   await page.getByRole('button',{name:'正面に戻す'}).click();
   assert.equal(await slider.inputValue(),'0');
   assert.equal(await page.locator('.pa-example').getAttribute('href'),'https://www.tiktok.com/@yukianggia/video/7138740136858193178');
   assert.equal(errors.length,0,errors.join('\n'));
   console.log(engine,width,JSON.stringify(metrics));
   await page.close();
  }
 }finally{await browser.close();}
}
