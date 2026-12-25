import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
await mkdir('vcl-preview', { recursive: true });
for (const [name, launcher] of [['chromium', chromium], ['webkit', webkit]]) {
  const browser = await launcher.launch();
  try {
    for (const width of [320, 390, 768, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('http://127.0.0.1:4173/portfolio/#/works/vcl', {waitUntil:'domcontentloaded'});
      await page.locator('.vcl-story').waitFor();
      await page.getByRole('button', {name:'操作を体験する'}).click();
      assert(await page.locator('#vcl-experience').evaluate(el => document.activeElement === el));
      const mix = page.getByRole('button', {name:'振って混ぜる'});
      assert(await mix.isDisabled());
      await page.locator('#vcl-tilt').fill('90');
      await page.locator('#vcl-tilt').fill('0');
      assert(await mix.isEnabled());
      for (let i=0; i<5; i++) await mix.click();
      assert(await page.getByRole('progressbar').getAttribute('aria-valuenow') === '100');
      await page.getByRole('button',{name:'リセット'}).click();
      assert(await mix.isDisabled());
      assert(await page.getByRole('progressbar').getAttribute('aria-valuenow') === '0');
      await page.getByRole('button',{name:/手認識/}).click();
      assert(await page.locator('.vcl-method-detail h3').innerText() === '手認識 / MediaPipe');
      await page.getByRole('button',{name:'接続ガイド',exact:true}).click();
      assert(await page.locator('.vcl-gallery-buttons button[aria-pressed=true]').innerText() === '接続ガイド');
      await page.locator('.vcl-story img').evaluateAll(async imgs => { for (const img of imgs) { img.loading='eager'; await img.decode(); } });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), name+' '+width+' overflow');
      assert.equal(errors.length,0,errors.join('\n'));
      if (width===390 || width===1440) await page.screenshot({path:'vcl-preview/'+name+'-'+width+'.png', fullPage:true});
      await page.close();
      console.log(name,width,'passed');
    }
  } finally { await browser.close(); }
}
