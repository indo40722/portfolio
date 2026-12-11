import { chromium, webkit, devices } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
await mkdir('presentation-check',{recursive:true});
for(const [engine,launcher] of [['chromium',chromium],['webkit',webkit]]){
 const browser=await launcher.launch();
 try{
  for(const width of [320,375,390,430,768,1440]){
   const context=await browser.newContext(width<500?{...devices['iPhone 13'],viewport:{width,height:844},defaultBrowserType:undefined}:{viewport:{width,height:900}});
   const page=await context.newPage();
   const url='http://127.0.0.1:4173/portfolio/#/works/perspective-ads';
   await page.goto(url,{waitUntil:'domcontentloaded'});
   const cover=page.getByRole('button',{name:'発表動画をページ内で再生'});
   await cover.scrollIntoViewIfNeeded();
   await cover.click();
   const frame=page.locator('.presentation-player iframe');
   await frame.waitFor({state:'visible'});
   // Keep the actual YouTube iframe; do not require autoplay or external service availability.
   await page.waitForTimeout(1200);
   const verify=async()=>{
    const geometry=await frame.evaluate(el=>{
     const f=el.getBoundingClientRect(), p=el.parentElement.getBoundingClientRect(), panel=el.closest('.presentation-panel').getBoundingClientRect();
     return {fw:f.width,pw:p.width,fr:f.right,pr:p.right,pl:p.left,fl:f.left,cardRight:panel.right,viewport:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth};
    });
    assert(Math.abs(geometry.fw-geometry.pw)<2,JSON.stringify(geometry));
    assert(geometry.fr<=geometry.pr+1 && geometry.fl>=geometry.pl-1,JSON.stringify(geometry));
    assert(geometry.fr<=geometry.cardRight+1 && geometry.fr<=geometry.viewport+1,JSON.stringify(geometry));
    assert(geometry.scrollWidth<=geometry.viewport+1,JSON.stringify(geometry));
    console.log(engine,width,JSON.stringify(geometry));
   };
   await verify();
   if(width===390){await page.screenshot({path:'presentation-check/'+engine+'-390.png'});await page.setViewportSize({width:430,height:844});await page.waitForTimeout(400);await verify();}
   await context.close();
  }
 }finally{await browser.close();}
}
