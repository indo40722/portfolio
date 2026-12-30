import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

const base = 'http://127.0.0.1:4173/portfolio/';
await mkdir('data-award-check', {recursive:true});
const browser = await chromium.launch();
try {
  for (const width of [320,390,768,1024,1440,1920,2560]) {
    const page = await browser.newPage({viewport:{width,height:900},deviceScaleFactor:1,reducedMotion:'reduce',isMobile:width<500,hasTouch:width<500});
    const errors = [];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(base+'#/works/data-award',{waitUntil:'domcontentloaded'});
    const story = page.locator('.da-story');
    await story.waitFor();
    await page.evaluate(()=>document.fonts.ready);
    assert.match(await story.locator('h1').textContent(),/学生データ分析.*AWARD 2025/);
    assert.equal(await story.locator('.da-step').count(),4);
    assert.equal(await story.locator('.da-facts>div').count(),3);
    assert.match(await story.locator('.da-result h2').textContent(),/準優勝/);
    assert.equal(await story.locator('.da-tools li').count(),5);
    assert.equal(await story.locator('img').count(),1);
    assert.equal(await story.locator('iframe,video').count(),0);
    assert(await story.locator('.da-hero-visual img').evaluate(async img=>{await img.decode();return img.naturalWidth>0 && new URL(img.src).origin===location.origin}));
    assert.match(await story.locator('.da-image-caption').textContent(),/実地図ではありません/);
    assert(!((await story.innerText()).includes('生成画像')), 'Production notes must not appear in the public story');
    assert.equal(await story.locator('#da-overview-title span').count(),2);
    assert.equal(await story.locator('.da-process-art svg').count(),4);
    assert.equal(await story.locator('.da-overview-art svg').count(),1);
    const bounds = await page.evaluate(()=>{
      const rect=s=>document.querySelector(s).getBoundingClientRect();
      const art=rect('.da-hero-visual img'),visual=rect('.da-hero-visual');
      const shell=rect('.da-hero-inner'),header=rect('.header-shell');
      return {viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,artRight:art.right,visualRight:visual.right,shellLeft:shell.left,shellWidth:shell.width,headerLeft:header.left,headerWidth:header.width,animation:getComputedStyle(document.querySelector('.da-ribbon')).animationName};
    });
    assert(bounds.scroll<=bounds.viewport+1,JSON.stringify(bounds));
    assert(bounds.artRight<=bounds.visualRight+1,JSON.stringify(bounds));
    if(width>=1024){
      assert(Math.abs(bounds.shellLeft-bounds.headerLeft)<=2, 'AWARD must align with shared header: '+JSON.stringify(bounds));
      assert(Math.abs(bounds.shellWidth-bounds.headerWidth)<=2, 'AWARD must use the shared header width: '+JSON.stringify(bounds));
      assert(bounds.shellWidth/bounds.viewport>=0.70,'Desktop content must not collapse into a narrow centered column: '+JSON.stringify(bounds));
    }
    if(width>=1024){const tops=await story.locator('.da-step').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().top));assert(tops.every(y=>Math.abs(y-tops[0])<2),'Four cards must occupy one row on desktop');}
    assert.equal(bounds.animation,'none','Reduced motion not respected');
    for(const href of await story.locator('a[target="_blank"]').evaluateAll(links=>links.map(a=>a.getAttribute('href')))){
      assert.equal(href,'https://techplay.jp/column/2101');
    }
    if([390,1440,1920,2560].includes(width)){
      await page.screenshot({path:'data-award-check/'+width+'-hero.png'});
      await page.screenshot({path:'data-award-check/'+width+'-full.png',fullPage:true});
    }
    await story.locator('.da-back').focus();
    await page.keyboard.press('Enter');
    await page.waitForURL('**/#works');
    await page.locator('#works').waitFor();
    assert.equal(await story.count(),0);
    assert.deepEqual(errors,[]);
    console.log('PASS',width,JSON.stringify(bounds));
    await page.close();
  }
} finally {
  await browser.close();
}
