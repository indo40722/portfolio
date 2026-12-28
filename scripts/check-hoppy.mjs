import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const base = 'http://127.0.0.1:4173/portfolio/';
await mkdir('hoppy-check', {recursive:true});
const browser = await chromium.launch();
try {
  for (const width of [320,390,768,1440,1920,2560]) {
    const page = await browser.newPage({viewport:{width,height:900},deviceScaleFactor:1,reducedMotion:'reduce',isMobile:width<500,hasTouch:width<500});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(base+'#/works/hoppy',{waitUntil:'domcontentloaded'});
    await page.locator('.hoppy-story').waitFor();
    await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.locator('.hoppy-story h1').textContent(),'Hoppy');
    assert.equal(await page.locator('.hoppy-story .hoppy-shot').count(),5);
    assert.equal(await page.locator('.hoppy-story .hoppy-chapter').count(),6);
    await page.locator('.hoppy-story img').evaluateAll(async images=>{
      await Promise.all(images.map(img=>{img.loading='eager';return img.decode()}));
      if(images.some(img=>!img.naturalWidth)) throw Error('Image decode failed');
    });
    const geom=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,images:[...document.querySelectorAll('.hoppy-story img')].map(img=>({src:img.getAttribute('src'),width:img.naturalWidth,height:img.naturalHeight,rendered:img.getBoundingClientRect().width}))}));
    assert(geom.scroll<=geom.viewport+1,JSON.stringify(geom));
    if(width>=1440) {
      const fidelity=await page.evaluate(()=>{
        const box=s=>document.querySelector(s).getBoundingClientRect();
        const inner=box('.hoppy-metrics'), hero=box('.hoppy-hero-inner'), slide=box('.hoppy-shot'), title=box('.hoppy-hero h1');
        return {content:inner.width/innerWidth,hero:hero.width/innerWidth,slide:slide.width/innerWidth,slideOffset:Math.abs(slide.left-inner.left),titleSize:parseFloat(getComputedStyle(document.querySelector('.hoppy-hero h1')).fontSize)/innerWidth,bodySize:parseFloat(getComputedStyle(document.querySelector('.hoppy-reading')).fontSize)};
      });
      assert(fidelity.content>=.80&&fidelity.content<=.87,JSON.stringify(fidelity));
      assert(fidelity.hero>=.88,JSON.stringify(fidelity));
      assert(fidelity.slide>=.69&&fidelity.slide<=.75,JSON.stringify(fidelity));
      assert(fidelity.slideOffset<=3,JSON.stringify(fidelity));
      assert(fidelity.titleSize>=.065,JSON.stringify(fidelity));
      assert(fidelity.bodySize>=18,JSON.stringify(fidelity));
      console.log('FIDELITY',width,JSON.stringify(fidelity));
    }
    for(const img of geom.images) assert(img.rendered<=geom.viewport,JSON.stringify(img));
    const pdf=await page.locator('.hoppy-resource a').getAttribute('href');
    assert(pdf?.endsWith('.pdf'));
    const response=await page.request.get(new URL(pdf,base).href,{headers:{Range:'bytes=0-1023'}});
    assert(response.ok(),'PDF request failed: '+response.status());
    assert((await response.body()).subarray(0,5).toString()==='%PDF-','PDF signature missing');
    if(width===1440||width===390||width===2560) {
      await page.screenshot({path:'hoppy-check/'+width+'-hero.png'});
      await page.screenshot({path:'hoppy-check/'+width+'-full.png',fullPage:true});
    }
    for(const [index,id] of ['background','experience','role','engineering','lessons','result'].entries()){
      const button=page.locator('.hoppy-index button').nth(index);
      await button.focus();
      await page.keyboard.press('Enter');
      const section=page.locator('#hoppy-'+id);
      assert(await section.evaluate(el=>document.activeElement===el),'TOC focus failed '+id);
      assert(await section.evaluate(el=>{const r=el.getBoundingClientRect();return r.top>=0&&r.top<innerHeight}),'TOC scroll failed '+id);
      if(width===1440||width===390||width===2560) await page.screenshot({path:'hoppy-check/'+width+'-'+id+'.png'});
    }
    const roleDetails=page.locator('.hoppy-role-details');
    assert.equal(await roleDetails.locator('section').count(),4);
    await roleDetails.locator('summary').click();
    assert(await roleDetails.evaluate(el=>el.open));
    await roleDetails.locator('summary').click();
    assert(!(await roleDetails.evaluate(el=>el.open)));
    const gallery = page.locator('.hoppy-gallery');
    const labels = page.locator('.hoppy-gallery-labels button');
    const next = page.locator('.hoppy-next');
    const prev = page.locator('.hoppy-prev');
    assert.equal(await labels.count(),5);
    const shotWidth=await page.locator('.hoppy-shot').first().evaluate(el=>el.getBoundingClientRect().width);
    assert(shotWidth>=width*0.68,'Gallery image too narrow at '+width+': '+shotWidth);
    assert(await prev.isDisabled());
    await next.click();
    await page.waitForFunction(()=>document.querySelectorAll('.hoppy-gallery-labels button')[1]?.getAttribute('aria-pressed')==='true');
    await labels.nth(4).click();
    await page.waitForFunction(()=>document.querySelector('.hoppy-next')?.hasAttribute('disabled'));
    const lastPosition=await gallery.evaluate(el=>{const slides=el.querySelectorAll('.hoppy-shot');return Math.abs(el.scrollLeft-(slides[4].offsetLeft-slides[0].offsetLeft))});
    assert(lastPosition<=3,'Last slide does not align: '+lastPosition);
    await gallery.focus();
    await page.keyboard.press('Home');
    await page.waitForFunction(()=>document.querySelector('.hoppy-prev')?.hasAttribute('disabled'));
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(()=>document.querySelectorAll('.hoppy-gallery-labels button')[1]?.getAttribute('aria-pressed')==='true');
    await labels.nth(0).click();
    await page.waitForFunction(()=>document.querySelector('.hoppy-prev')?.hasAttribute('disabled'));
    if(width===1440||width===390||width===2560) {
      await page.screenshot({path:'hoppy-check/'+width+'-gallery.png'});
      await page.evaluate(()=>window.scrollTo(0,0));
      await page.screenshot({path:'hoppy-check/'+width+'-hero.png'});
      await page.screenshot({path:'hoppy-check/'+width+'-full.png',fullPage:true});
    }
    for(const a of await page.locator('.hoppy-shot img').all()){
      const href=await a.getAttribute('src');
      assert(href);
      const result=await page.request.get(new URL(href,base).href);
      assert(result.ok()&&result.headers()['content-type'].includes('image/'),'Image link failed '+href);
    }
    const enlarge=page.locator('.hoppy-enlarge');
    await enlarge.scrollIntoViewIfNeeded();
    const initialUrl=page.url();
    const before=await page.evaluate(()=>window.scrollY);
    const initialGallery=await gallery.evaluate(el=>el.scrollLeft);
    await enlarge.click();
    const modal=page.locator('.hoppy-lightbox');
    await modal.waitFor({state:'visible'});
    assert.equal(page.url(),initialUrl);
    assert.equal(await modal.locator('h2').textContent(),'体験投稿');
    const modalGeometry=await modal.evaluate(el=>({width:el.getBoundingClientRect().width/innerWidth,height:el.getBoundingClientRect().height/innerHeight,backdrop:getComputedStyle(el,'::backdrop').backgroundColor}));
    assert(modalGeometry.width<= (width<=800?.89:.81),JSON.stringify(modalGeometry));
    assert(modalGeometry.height<=.81,JSON.stringify(modalGeometry));
    assert(modalGeometry.backdrop.includes('0.38'),JSON.stringify(modalGeometry));
    assert(await modal.locator('img').evaluate(async img=>{await img.decode();return img.naturalWidth>0}));
    if(width===390||width===1440) await page.screenshot({path:'hoppy-check/'+width+'-lightbox.png'});
    await modal.locator('.hoppy-lightbox-close').click();
    await modal.waitFor({state:'hidden'});
    assert.equal(page.url(),initialUrl);
    await page.waitForFunction(y=>Math.abs(window.scrollY-y)<=2,before);
    assert(Math.abs(await gallery.evaluate(el=>el.scrollLeft)-initialGallery)<=2);
    assert(await enlarge.evaluate(el=>document.activeElement===el));
    await page.locator('.hoppy-shot-open').first().click();
    await modal.waitFor({state:'visible'});
    await page.keyboard.press('Escape');
    await modal.waitFor({state:'hidden'});
    assert.equal(page.url(),initialUrl);
    await enlarge.click();
    await modal.waitFor({state:'visible'});
    await page.mouse.click(2,2);
    await modal.waitFor({state:'hidden'});
    assert.equal(page.url(),initialUrl);
    await page.locator('.hoppy-footer a').click();
    await page.locator('#works').waitFor();
    await page.goto(base+'#/works/perspective-ads');
    await page.locator('.pa-story').waitFor();
    await page.goto(base+'#/works/omoi');
    await page.locator('.omoi-editorial').waitFor();
    assert.deepEqual(errors,[]);
    console.log('PASS',width,JSON.stringify(geom));
    await page.close();
  }
} finally { await browser.close(); }
