import { test,expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('Home opens the original guide and keyboard search finds inventory records',async({page})=>{
  await page.goto('/');
  await page.locator('#study-task').click();
  await expect(page.locator('li[data-item]:visible')).toHaveCount(11);
  await page.locator('.catalog-title[href="/projects/ascii-art-web/"]').click();
  await expect(page.getByRole('heading',{name:'ASCII Art Web',exact:true})).toBeVisible();
  await page.getByRole('link',{name:'NextEra Compass home'}).click();
  await expect(page.getByRole('button',{name:'Search projects',exact:true})).toBeVisible();
  await page.keyboard.press('Control+k');
  const search=page.getByRole('searchbox');
  await expect(search).toBeFocused();
  await search.fill('Net-cat');
  await search.press('Enter');
  await expect(page.locator('h1')).toHaveText('Net-cat');
  await page.getByRole('link',{name:'Find on roadmap'}).click();
  await expect(page.locator('#step-P07A')).toBeInViewport();
});

test('path changes and planning totals match both route sequences',async({page})=>{
  await page.goto('/journey/');
  await expect(page.locator('#route-state')).toContainText('No path selected');
  await expect(page.locator('#budget tbody tr td').allTextContents()).resolves.toEqual([
    '240 h','260 h','180 h','200 h','24 h','24 h','36 h','36 h','12 h','12 h','8 h','8 h','20 h','20 h'
  ]);
  expect(await page.locator('#budget tfoot td').allTextContents()).toEqual(['520 h','560 h']);
  for(const branch of ['B','A','B']){
    const input=page.locator('[data-route-choice][value="'+branch+'"]');
    await input.check();
    await page.reload();
    await expect(input).toBeChecked();
    await expect(page.locator('.sidebar .path-picker')).toContainText('Path '+branch);
    const ids=await page.locator('.road-block[data-branch=""] li, .road-block[data-branch="'+branch+'"] li')
      .evaluateAll(list=>list.map(li=>li.id.replace('step-','')));
    expect(ids).toEqual(['P01','P02','P03','P04','P05','P06',...(branch==='A'?['P07A']:['P07B','P08B']),'bridge','P09','P10','buffer']);
  }
  await page.locator('[data-route-choice][value=""]').check();
  await expect(page.locator('#route-state')).toContainText('No path selected');
});

test('gate and Forum advice follow reported gaps, unknowns, edits and undo',async({page})=>{
  await page.goto('/journey/#gate');
  const gate=page.locator('#gate-advice');
  const forum=page.locator('#forum-advice');
  await expect(gate).toContainText('Still unreported');
  await expect(page.locator('#gate [data-check]')).toHaveCount(7);
  for (const radio of await page.locator('#gate').getByLabel('Can demonstrate').all()) await radio.check();
  await expect(gate).toContainText('All prompts answered');
  await page.locator('#check-recursion').getByLabel('Need practice').check();
  await expect(gate).toHaveAttribute('href','#check-recursion');
  await expect(page.locator('#check-recursion .recommendation')).toBeVisible();
  await page.locator('#check-recursion .undo').click();
  await expect(gate).toContainText('All prompts answered');
  await expect(forum).toContainText('Still unreported');
  await page.locator('#forum').getByLabel('Need practice').check();
  await page.reload();
  await expect(forum).toContainText('Practice');
  await expect(gate).toContainText('All prompts answered');
  await page.goto('/');
  await page.locator('#current').selectOption('P10');
  await expect(page.locator('#priority')).toHaveAttribute('href','/journey/#check-shared-state');
  await page.locator('#priority').click();
  await expect(page.locator('#forum .recommendation')).toBeInViewport();
  await expect(page.locator('main')).not.toContainText(/verified mastery|passed audit|unlocked|\d+%/i);
});

test('compact menu, navigation and reflow work across all supported layouts',async({page})=>{
  await page.setViewportSize({width:320,height:660});
  await page.goto('/');
  await page.getByRole('button',{name:'Open menu'}).click();
  await page.getByRole('dialog').getByRole('link',{name:'Journey',exact:true}).click();
  await expect(page.locator('#roadmap')).toBeVisible();
  for(const path of ['/journey/','/','/projects/','/projects/groupie-tracker-vizualisations/']){
    await page.goto(path);
    if(path==='/projects/') await page.locator('#more-filters summary').click();
    if(path==='/') await page.locator('#current').selectOption('OPT-11');
    for(const width of [320,375,768,1024,1280]){
      await page.setViewportSize({width,height:760});
      expect.soft(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth),path+' '+width).toBe(0);
    }
  }
});

for (const [name,path] of [['Home','/'],['Roadmap','/journey/'],['Catalog','/projects/'],['Inventory','/projects/Git/']] as const) {
  test(name+' accessibility with interactive content visible',async({page})=>{
    if(name === 'Catalog' || name === 'Inventory') await page.setViewportSize({width:390,height:844});
    await page.goto(path);
    if(name==='Catalog') await page.locator('#more-filters summary').click();
    if(name==='Home') await page.locator('#week').selectOption('4');
    if(name==='Roadmap') {
      await page.locator('[data-route-choice][value=B]').check();
      await page.locator('#check-queue').getByLabel('Need practice').check();
    }
    const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
    expect(result.violations.map(v=>[v.id,v.nodes.slice(0,3).map(n=>n.target),v.nodes[0]?.failureSummary])).toEqual([]);
  });
}
