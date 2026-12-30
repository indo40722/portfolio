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
   await page.waitForFunction(()=>{const imgs=[...document.querySelectorAll('.pav18 img')];return imgs.length>=10&&imgs.every(i=>i.complete&&i.naturalWidth>0)},{},{timeout:20000});
   const images=await page.locator('.pav18 img').evaluateAll(imgs=>imgs.map(i=>({alt:i.alt,src:i.getAttribute('src'),loading:i.loading,loaded:i.complete&&i.naturalWidth>0})));
   assert(images.every(i=>i.loading!=='lazy'&&i.loaded),JSON.stringify(images));
   for(const alt of ['広告の3画面を登録する管理機能','QRコードの出現率を設定する管理機能','Perspective Adsの作品紹介ビジュアル'])assert(images.some(i=>i.alt===alt&&i.loaded),'Missing initial artwork: '+alt);
   for(const [sel,t] of [['.p18-production-heading','広告の制作から、'],['.p18-future-heading','隠れているかも。'],['.p18-shift-art','SHIFT賞']])assert((await page.locator(sel).first().textContent()).includes(t),'Missing initial heading: '+t);
   console.log('INITIAL ARTWORK PASS',engine,width,images.length);
   // Native players must be present before any user action.
   const frame=page.locator('.p18-video iframe');
   const caseFrame=page.locator('.p18-example iframe');
   for(const [player,id] of [[frame,'LirAmve0kX4'],[caseFrame,'4Bi3ONOAsZY']]){
    await player.waitFor({state:'visible'});
    const src=new URL(await player.getAttribute('src'));
    assert.equal(src.hostname,'www.youtube.com');
    assert.equal(src.pathname,'/embed/'+id);
    assert.notEqual(src.searchParams.get('autoplay'),'1');
    assert(await player.getAttribute('title'));
   }
   const presentationURL=new URL(await frame.getAttribute('src'));
   assert.equal(presentationURL.searchParams.get('start'),'8757');
   assert.equal(presentationURL.searchParams.get('end'),'8937');
   assert.equal(await page.getByRole('button',{name:'発表映像を見る',exact:false}).count(),0);
   assert.equal(await page.getByRole('button',{name:'先行事例の映像を見る',exact:false}).count(),0);
   assert(await page.locator('.p18-presentation a[href*="youtube.com/watch?v=LirAmve0kX4"]').isVisible());
   assert(await page.locator('.p18-example a[href*="youtube.com/watch?v=4Bi3ONOAsZY"]').isVisible());
   console.log('NATIVE PLAYERS PRESENT',engine,width);
   if(width===390||width===1440){await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:'presentation-check/'+engine+'-'+width+'-initial-full.png',fullPage:true,animations:'disabled'});}
   await frame.scrollIntoViewIfNeeded();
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
   const caseGeometry=await caseFrame.evaluate(el=>({width:el.clientWidth,height:el.clientHeight,parent:el.parentElement.clientWidth,left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right,viewport:document.documentElement.clientWidth}));
   assert(caseGeometry.width>0&&Math.abs(caseGeometry.width/caseGeometry.height-16/9)<.05,JSON.stringify(caseGeometry));
   assert(caseGeometry.left>=-2&&caseGeometry.right<=caseGeometry.viewport+2,JSON.stringify(caseGeometry));
   console.log('NATIVE CASE GEOMETRY PASS',engine,width,JSON.stringify(caseGeometry));
   // Verify VCL's native player on the same desktop/mobile matrix before deployment.
   await page.goto('http://127.0.0.1:4173/portfolio/#/works/vcl',{waitUntil:'domcontentloaded'});
   const vcl=page.locator('.vcl-presentation-tile iframe');
   await vcl.waitFor({state:'visible'});
   const vclURL=new URL(await vcl.getAttribute('src'));
   assert.equal(vclURL.hostname,'www.youtube.com');
   assert.equal(vclURL.pathname,'/embed/tIwCEH7rwcs');
   assert.notEqual(vclURL.searchParams.get('autoplay'),'1');
   assert.equal(await page.getByRole('button',{name:'VCL / アプリ紹介動画を再生'}).count(),0);
   assert(await page.locator('.vcl-presentation-link a[href*="youtube.com/watch?v=tIwCEH7rwcs"]').isVisible());
   const vclGeometry=await vcl.evaluate(el=>{const r=el.getBoundingClientRect();return {width:r.width,height:r.height,left:r.left,right:r.right,viewport:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth}});
   assert(vclGeometry.width>0&&Math.abs(vclGeometry.width/vclGeometry.height-16/9)<.12&&vclGeometry.left>=-1&&vclGeometry.right<=vclGeometry.viewport+1&&vclGeometry.scrollWidth<=vclGeometry.viewport+1,JSON.stringify(vclGeometry));
   console.log('VCL NATIVE PLAYER PASS',engine,width,JSON.stringify(vclGeometry));
   if(width===390||width===1440){await page.locator('.vcl-links').screenshot({path:'presentation-check/vcl-'+engine+'-'+width+'.png',animations:'disabled'});}
   await context.close();
  }
 }finally{await browser.close();}
}
