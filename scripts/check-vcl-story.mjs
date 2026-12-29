import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
await mkdir('vcl-preview', {recursive:true});
for(const [name,launcher] of [['chromium',chromium],['webkit',webkit]]) {
  const browser=await launcher.launch();
  try {
    for(const width of [320,390,768,1440,1920]) {
      const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:4173/portfolio/#/works/vcl',{waitUntil:'domcontentloaded'});
      await page.locator('.vcl-approved').waitFor();
      await page.locator('.vcl-layout img').evaluateAll(async imgs=>{for(const img of imgs){img.loading='eager';await img.decode();}});
      await page.evaluate(()=>document.fonts.ready);
      // Check actual rotated photo/label bounds, rather than relying on stacking order.
      const prototypeOverlaps=await page.evaluate(()=>{
        const board=document.querySelector('.vcl-prototypes');
        if(board.getBoundingClientRect().width<1000)return [];
        const cards=[...board.querySelectorAll('.vcl-proto-card')];
        const labels=cards.flatMap((card,index)=>{
          const label=card.querySelector('button span');
          return label?[{index,rect:label.getBoundingClientRect(),name:label.innerText}]:[];
        });
        const conflicts=[];
        for(const label of labels){
          for(let i=0;i<cards.length;i++){
            if(i===label.index)continue;
            const photo=cards[i].querySelector('button').getBoundingClientRect();
            const x=Math.min(photo.right,label.rect.right)-Math.max(photo.left,label.rect.left);
            const y=Math.min(photo.bottom,label.rect.bottom)-Math.max(photo.top,label.rect.top);
            if(x>1&&y>1)conflicts.push(label.name+' overlaps '+cards[i].querySelector('button').getAttribute('aria-label'));
          }
          if(label.rect.bottom>board.getBoundingClientRect().bottom)conflicts.push(label.name+' extends beyond the prototype section');
        }
        return conflicts;
      });
      assert.deepEqual(prototypeOverlaps,[],'prototype captions do not overlap other photos');
      assert.equal(await page.locator('.vcl-limits').count(),0,'removed limitations section stays absent');
      assert.equal(await page.getByRole('heading',{name:'残された課題',exact:true}).count(),0);
      assert.equal(await page.locator('.vcl-gold-art img').count(),1,'award artwork is present');
      assert.equal(await page.locator('.vcl-outcome img').count(),1,'award strip contains only the gold artwork');
      assert.equal(await page.locator('.vcl-outcome .vcl-stat').count(),3,'all three outcome figures remain');
      assert.equal(await page.getByRole('button',{name:'HAL EVENT WEEK 金賞の受賞詳細'}).count(),1,'award accessible label');
      assert.equal(await page.locator('.vcl-type-title img').count(),6,'all generated headlines are present');
      assert.equal(await page.locator('.vcl-type-note img').count(),3,'all handwritten annotations are present');
      assert.equal(await page.locator('.vcl-type-title h2').count(),6,'semantic headings remain available');
      assert(await page.getByRole('heading',{name:/実験を、\s*手で理解する。/}).count()===1,'hero accessible heading');
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' '+width+' overflow');
      assert(await page.evaluate(()=>{
        const selectors=['.vcl-outcome','.vcl-responsibility','.vcl-links','.vcl-footer'];
        const bounds=selectors.map(sel=>document.querySelector(sel).getBoundingClientRect());
        return bounds.every((rect,i)=>i===0||rect.top>=bounds[i-1].bottom-1);
      }),'closing chapters do not overlap');
      const nativePlayer=page.locator('.vcl-presentation-tile iframe');
      assert.equal(await nativePlayer.count(),1,'native YouTube iframe is present before interaction');
      const videoURL=new URL(await nativePlayer.getAttribute('src'));
      assert.equal(videoURL.pathname,'/embed/tIwCEH7rwcs');
      assert.notEqual(videoURL.searchParams.get('autoplay'),'1');
      assert.equal(await page.getByRole('button',{name:'VCL / アプリ紹介動画を再生'}).count(),0);
      assert(await page.locator('.vcl-presentation-link a').isVisible());
      const playerBounds=await nativePlayer.boundingBox();
      assert(playerBounds&&Math.abs(playerBounds.width/playerBounds.height-16/9)<.12&&playerBounds.x>=-1&&playerBounds.x+playerBounds.width<=width+1,'native player fits viewport');
      const poster=await page.locator('.vcl-presentation-tile').boundingBox();
      assert(poster&&Math.abs(poster.width/poster.height-16/9)<.12,'closing video preserves 16:9');
      await page.getByRole('button',{name:'HAL EVENT WEEK 金賞の受賞詳細'}).click();
      await page.getByRole('dialog',{name:'成果・展示制作物'}).waitFor();
      assert(await page.getByRole('dialog',{name:'成果・展示制作物'}).locator('img').count()>=2,'exhibition photos remain in the detail dialog');
      await page.getByRole('button',{name:'閉じる',exact:true}).click();
      await page.evaluate(()=>window.scrollTo(0,0));
      await page.evaluate(()=>{if(document.activeElement instanceof HTMLElement)document.activeElement.blur();});
      if(width===390||width===1440||width===1920) await page.screenshot({path:`vcl-preview/${name}-${width}.png`,fullPage:true,animations:'disabled'});
      await page.getByRole('button',{name:'操作を体験する'}).click();
      assert(await page.locator('#vcl-experience').evaluate(el=>document.activeElement===el));
      const mix=page.getByRole('button',{name:'振って混ぜる'});
      assert(await mix.isDisabled());
      await page.locator('#vcl-tilt').fill('90');
      await page.locator('#vcl-tilt').fill('0');
      assert(await mix.isEnabled());
      for(let i=0;i<5;i++)await mix.click();
      assert.equal(await page.getByRole('progressbar').getAttribute('aria-valuenow'),'100');
      await page.getByRole('button',{name:'リセット'}).click();
      assert(await mix.isDisabled());
      assert.equal(await page.getByRole('progressbar').getAttribute('aria-valuenow'),'0');
      await page.getByRole('button',{name:'MediaPipeの試作記録を読む'}).click();
      await page.getByRole('dialog',{name:'MediaPipe'}).waitFor();
      await page.getByRole('button',{name:'閉じる',exact:true}).click();
      assert(await page.getByRole('dialog').count()===0);
      assert.equal(await page.locator('.vcl-feature-screen img').count(),1,'one large feature screenshot');
      const screen=await page.locator('.vcl-feature-screen').boundingBox();
      const layout=await page.locator('.vcl-layout').boundingBox();
      assert(screen&&layout&&screen.width/layout.width >= (layout.width>=1000?.60:.80),'feature screenshot uses meaningful available width');
      for(const feature of ['実験の選択','フリーモード','トロフィー','学習記録','接続ガイド']){
        await page.getByRole('button',{name:feature,exact:true}).click();
        await page.locator('.vcl-feature-screen img').evaluate(img=>img.decode());
        assert.equal(await page.locator('.vcl-feature-description h3').innerText(),feature);
        assert.equal(await page.getByRole('button',{name:feature+'の画面を拡大する'}).count(),1);
      }
      await page.getByRole('button',{name:'接続ガイド',exact:true}).click();
      assert.equal(await page.locator('.vcl-gallery-nav button[aria-pressed=true]').innerText(),'接続ガイド');
      await page.getByRole('button',{name:'接続ガイドの画面を拡大する'}).click();
      await page.getByRole('dialog',{name:'接続ガイド'}).waitFor();
      await page.keyboard.press('Escape');
      assert(await page.getByRole('dialog').count()===0);
      await page.getByRole('button',{name:'Joy-Con実機検証を再生'}).click();
      await page.locator('dialog video').waitFor();
      await page.getByRole('button',{name:'閉じる',exact:true}).click();
      assert.equal(errors.length,0,errors.join('\n'));
      await page.close();
      console.log(name,width,'passed');
    }
  }finally{await browser.close();}
}
