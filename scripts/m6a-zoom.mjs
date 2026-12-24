import { chromium,expect } from '@playwright/test';
import { mkdtempSync,mkdirSync,writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// A fresh Chromium test profile. Never set preferences in an existing browser.
const profile=mkdtempSync(path.join(os.tmpdir(),'compass-lab-'));
mkdirSync(path.join(profile,'Default'));
writeFileSync(path.join(profile,'Default','Preferences'),JSON.stringify({
  partition:{default_zoom_level:{x:Math.log(2)/Math.log(1.2)}}
}));
const context=await chromium.launchPersistentContext(profile,{
  ...(process.env.COMPASS_CHROMIUM?{executablePath:process.env.COMPASS_CHROMIUM}:{channel:'chromium'}),
  headless:true,args:['--window-size=1280,900','--force-device-scale-factor=1'],viewport:null,reducedMotion:'reduce'
});
const base='http://127.0.0.1:4321';
try{
  const page=context.pages()[0];
  console.log('Chromium',context.browser()?.version(),'Native 200% zoom, device scale 1');
  for(const url of ['/','/journey/','/projects/','/projects/ascii-art-web/','/projects/groupie-tracker-search-bar/',
    '/knowledge/','/knowledge/OS-08/','/checkpoints/','/checkpoints/CP12/','/career/','/career/options/?item=OPT-11']){
    await page.goto(base+url);
    await expect(page.locator('body')).toHaveClass(/enhanced/);
    const view=await page.evaluate(async()=>{
      await document.fonts.ready;
      return {devicePixelRatio,outerWidth,innerWidth,scroll:document.documentElement.scrollWidth};
    });
    console.log(url,view);
    expect(view.devicePixelRatio).toBeCloseTo(2,2);
    expect(view.innerWidth).toBeLessThanOrEqual(640);
    expect(view.scroll).toBeLessThanOrEqual(view.innerWidth);
    await expect(page.getByRole('heading',{level:1})).toBeVisible();
    if(url==='/projects/ascii-art-web/'){
      // Native zoom changes the ratio between CSS pixels and the surface.
      // Save the whole surface without imposing a CSS-sized crop.
      const cdp=await context.newCDPSession(page);
      const {data}=await cdp.send('Page.captureScreenshot',{format:'png',fromSurface:true});
      writeFileSync('review/m6a/guide-zoom.png',Buffer.from(data,'base64'));
      await cdp.detach();
      await page.keyboard.press('Control+k');
      await page.keyboard.type('NW-04');
      await page.keyboard.press('Enter');
      await expect(page.locator('#NW-04 summary')).toBeInViewport();
      await expect(page.locator('#NW-04 summary')).toBeFocused();
      await page.getByRole('button',{name:'Open guide menu'}).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('button',{name:'Open guide menu'})).toBeFocused();
    }
  }
}finally{await context.close()}
