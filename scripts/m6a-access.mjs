import { chromium, expect } from '@playwright/test';
import { writeFileSync } from 'node:fs';

const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce',locale:'en-US'});
const cdp=await page.context().newCDPSession(page);
await cdp.send('Accessibility.enable');
const base='http://127.0.0.1:4321';
const evidence={engine:browser.version(),method:'Chromium Accessibility.getFullAXTree, synthetic input. No speech capture.',observations:[]};
async function observe(state,queries){
  const {nodes}=await cdp.send('Accessibility.getFullAXTree');
  for(const [role,name,property,expected] of queries){
    const found=nodes.filter(n=>!n.ignored&&n.role?.value===role&&name.test(n.name?.value??''));
    const matches=found.map(n=>({name:n.name?.value,attributes:Object.fromEntries(
      n.properties.filter(p=>['focused','checked','live','expanded','modal','pressed','level'].includes(p.name))
        .map(p=>[p.name,p.value.value])
    )}));
    evidence.observations.push({state,role,match:name.source,matches});
    expect(matches.length,state+' '+role+' '+name).toBeGreaterThan(0);
    if(property)expect(matches.some(m=>String(m.attributes[property])===expected),state+' '+property).toBe(true);
  }
}
try{
  await page.goto(base+'/projects/ascii-art-web/');
  await expect(page.locator('body')).toHaveClass(/enhanced/);
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:'review/m6a/guide-desktop.png'});
  await observe('entry',[['heading',/^ASCII Art Web$/,'level','1'],['link',/^Skip to content/],['main',/.*/]]);
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('searchbox')).toBeFocused();
  await observe('search',[['dialog',/^Search guide/,'modal','true'],['searchbox',/Search P03/,'focused','true'],['status',/.*/,'live','polite']]);
  await page.keyboard.press('Escape');
  await page.locator('#ask-renderer').getByLabel('Need practice').check();
  await observe('gap',[['radio',/Need practice/,'checked','true'],['status',/.*/,'live','polite'],
    ['StaticText',/practice exercise and study link/],['button',/^Undo/]]);
  await page.locator('#ask-renderer .undo').click();
  await observe('undo',[['radio',/^Not assessed/,'focused','true'],['StaticText',/Restored your previous answer/]]);
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+'/projects/ascii-art-web/');
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:'review/m6a/guide-mobile.png'});
  await page.getByRole('button',{name:'Open guide menu'}).click();
  await observe('mobile menu',[['dialog',/Guide menu/,'modal','true'],['button',/Close menu/],['navigation',/^Main$/]]);
  await page.keyboard.press('Escape');
  await page.goto(base+'/checkpoints/CP12/#topic-1');
  const button=page.locator('#topic-1 [data-save-practice]');
  await button.click();
  await observe('reminder',[['button',/Saved for practice/,'pressed','true'],['StaticText',/Practice reminder added/] ]);
  console.log(evidence.engine,evidence.observations.length,'accessibility tree checks');
} finally {
  writeFileSync('review/m6a/accessibility.json',JSON.stringify(evidence,null,2)+'\n');
  await browser.close();
}
