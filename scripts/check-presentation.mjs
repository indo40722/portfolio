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
   // Verify first-load artwork without scrolling or overriding loading in the test.
   await page.locator('.pav18 h1').waitFor();
   await page.waitForFunction(()=>{const imgs=[...document.querySelectorAll('.pav18 img')];return imgs.length>=22&&imgs.every(i=>i.complete&&i.naturalWidth>0)},{},{timeout:20000});
   const images=await page.locator('.pav18 img').evaluateAll(imgs=>imgs.map(i=>({alt:i.alt,src:i.getAttribute('src'),loading:i.loading,loaded:i.complete&&i.naturalWidth>0})));
   assert(images.every(i=>i.loading!=='lazy'&&i.loaded),JSON.stringify(images));
   for(const alt of ['広告の制作から、','広告の3画面を登録する管理機能','QRコードの出現率を設定する管理機能','隠れているかも。','SHIFT賞'])assert(images.some(i=>i.alt===alt&&i.loaded),'Missing initial artwork: '+alt);
   const official=await page.locator('.p18-video > img').getAttribute('src');
   const caseOfficial=await page.locator('.p18-example-thumbnail').count();
   assert(official?.includes('/vi/LirAmve0kX4/hqdefault.jpg')||images.some(i=>i.alt==='Perspective Adsの作品紹介ビジュアル（コンセプト）'&&i.loaded),'Presentation thumbnail or fallback missing');
   if(caseOfficial){assert((await page.locator('.p18-example-thumbnail').getAttribute('src')).includes('/vi/4Bi3ONOAsZY/hqdefault.jpg'))}
   else{assert(await page.locator('.p18-example-art strong').isVisible(),'Case thumbnail fallback missing')}
   console.log('INITIAL ARTWORK PASS',engine,width,images.length,'presentationOfficial',official?.includes('i.ytimg.com'),'caseOfficial',Boolean(caseOfficial));
   if(width===390||width===1440){await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:'presentation-check/'+engine+'-'+width+'-initial-full.png',fullPage:true,animations:'disabled'});}
   const cover=page.getByRole('button',{name:'発表映像を見る',exact:false});
   await cover.scrollIntoViewIfNeeded();
   await cover.click();
   const frame=page.locator('.p18-video iframe');
   await frame.waitFor({state:'visible'});
   // Keep the actual YouTube iframe; do not require autoplay or external service availability.
   await page.waitForTimeout(1200);
   const verify=async()=>{
    const geometry=await frame.evaluate(el=>{
     const f=el.getBoundingClientRect(), p=el.parentElement.getBoundingClientRect(), panel=el.closest('.p18-video').getBoundingClientRect();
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
   // Both preview cards still open the matching official player.
   await page.getByRole('button',{name:'先行事例の映像を見る',exact:false}).click();
   assert((await page.locator('.p18-example iframe').getAttribute('src')).includes('/embed/4Bi3ONOAsZY'));
   await context.close();
  }
  // Independently exercise failed third-party thumbnail requests.
  const fallback=await browser.newPage({viewport:{width:390,height:844}});
  await fallback.route('https://i.ytimg.com/**',route=>route.abort());
  await fallback.goto('http://127.0.0.1:4173/portfolio/#/works/perspective-ads',{waitUntil:'domcontentloaded'});
  await fallback.locator('.p18-example-art strong').waitFor();
  await fallback.waitForFunction(()=>{const img=document.querySelector('.p18-video > img');return img?.alt==='Perspective Adsの作品紹介ビジュアル（コンセプト）'&&img.complete&&img.naturalWidth>0});
  console.log('THUMBNAIL FALLBACK PASS',engine);
  await fallback.close();
 }finally{await browser.close();}
}
