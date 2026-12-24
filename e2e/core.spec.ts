import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import inventory from '../src/content/inventory.json' with { type:'json' };

const core = inventory.projects.filter(p => p.role !== 'Elective');
const url = (id:string) => '/projects/'+core.find(p=>p.id===id)!.slug+'/';

for (const p of core) {
  test(p.id+' renders a draft, identifies a gap and preserves individual evidence', async ({ page }) => {
    const errors:string[] = [];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(url(p.id));
    await expect(page.locator('body')).toHaveClass(/enhanced/);
    await expect(page.locator('h1')).toHaveText(p.title);
    await expect(page.locator('.draft')).toHaveText('Draft');
    await expect(page.locator('#official .source')).toHaveCount(2);
    await expect(page.locator('#official')).toContainText('unconfirmed');
    await expect(page.locator('.stages li')).toHaveCount(p.learningDays!);
    await expect(page.locator('#scope')).toContainText('No JavaScript');
    await expect(page.locator('#practice')).toContainText('No AI during checkpoints');
    await expect(page.locator('#checkpoints')).toContainText('3 hours each · Individual · No AI');
    await expect(page.locator('#advice-copy')).toContainText('unanswered');
    await expect(page.locator('#advice-actions a')).toHaveAttribute('href',p.id==='P03'?'#ask-renderer':'#ask-prior');
    const topic = page.locator('.topic').first();
    const id = await topic.getAttribute('id');
    await topic.locator('summary').click();
    await topic.locator('a[href="#ask-'+id+'"]').click();
    const prompt=page.locator('#ask-'+id);
    await prompt.getByLabel('Need practice').check();
    await prompt.getByRole('link').click();
    await expect(page.locator('.resources li:target')).toContainText('Evidence');
    await expect(page.locator('.resources li:target .resource-link')).toHaveAttribute('href',/^https:/);
    await page.locator('#ask-defense').getByLabel('Can demonstrate').check();
    await page.reload();
    await expect(prompt.getByLabel('Need practice')).toBeChecked();
    await expect(page.locator('#ask-defense').getByLabel('Can demonstrate')).toBeChecked();
    await expect(page.locator('#advice-title')).toContainText('Revisit');
    await expect(page.locator('#advice-actions a').first()).toHaveAttribute('href','#ask-'+id);
    await expect(page.locator('.check-summary')).toContainText('Self-report only');
    await expect(page.locator('main')).not.toContainText(/\d+%|passed audit|unlocked|self-check complete/i);
    await page.setViewportSize({width:320,height:780});
    await page.locator('details').evaluateAll(items=>items.forEach(el=>el.setAttribute('open','')));
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    expect(errors).toEqual([]);
  });
}

for(const path of ['A','B'] as const){
  test('walks Path '+path+' to the final evidence review without requiring the alternative',async({page})=>{
    const route=inventory.paths[path];
    await page.goto('/journey/');
    await page.locator('[data-route-choice][value='+path+']').check();
    await page.goto(url('P01'));
    for(const [index,id] of route.entries()) {
      await expect(page).toHaveURL(new RegExp(url(id)+'$'));
      if (id==='P09'||id==='P10') await expect(page.locator('#prerequisites a')).toHaveAttribute('href','/journey/#'+(id==='P09'?'gate':'forum'));
      const next=route[index+1];
      if(next) {
        const card=page.locator('[data-next="'+next+'"]');
        if (next==='P09'||next==='P10') await expect(card.locator('a').first()).toHaveAttribute('href','/journey/#'+(next==='P09'?'gate':'forum'));
        await card.locator('a[href="'+url(next)+'"]').click();
      }
    }
    await expect(page.locator('.next-card')).toContainText('Final evidence review');
    await expect(page.locator('.next-card a')).toHaveAttribute('href','/journey/#buffer');
  });
}

test('current shortcut, shared reports and branch gaps follow reversible selections',async({page})=>{
  await page.goto('/');
  const current=page.locator('.sidebar [data-current-link]');
  await expect(current).toHaveAttribute('href','/#current-project');
  for(const id of ['P02','P07A','P07B']) {
    await page.goto(url(id));
    await page.locator('#ask-defense').getByLabel('Need practice').check();
  }
  await page.locator('.project-pin').click();
  for(const path of ['B','A','B']){
    await page.goto('/journey/');
    await page.locator('[data-route-choice][value='+path+']').check();
    await page.goto('/');
    await expect(current).toHaveAttribute('href',path==='B'?url('P07B'):'/#current-project');
    await expect(page.locator('#gaps a')).toHaveCount(2);
    await expect(page.locator('#gaps')).toContainText('P02');
    await expect(page.locator('#gaps')).toContainText('P07'+path);
    await expect(page.locator('#reports a')).toHaveCount(3);
    await expect(page.locator('#reports')).toContainText('Other path');
  }
  await current.click();
  await expect(page.locator('#ask-defense').getByLabel('Need practice')).toBeChecked();
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  await page.getByRole('button',{name:'Open menu'}).click();
  await expect(page.locator('#menu [data-current-link]')).toHaveAttribute('href',url('P07B'));
});

test('mobile Forum knowledge and daily plans are accessible', async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto(url('P10'));
  await page.locator('.topic summary').first().click();
  await page.locator('.schedule summary').last().click();
  const results=await new AxeBuilder({page}).analyze();
  expect(results.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([]);
});

test('a full Forum self-report cannot replace the shared-state check',async({page})=>{
  await page.goto('/journey/#forum');
  await page.locator('#check-shared-state').getByLabel('Need practice').check();
  await page.goto(url('P10'));
  for (const answer of await page.getByLabel('Can demonstrate',{exact:true}).all()) await answer.check();
  await expect(page.locator('[data-count]')).toContainText('All 14 prompts answered · Self-report only');
  await expect(page.locator('#advice-actions a')).toHaveAttribute('href','/journey/#check-shared-state');
  await page.locator('#advice-actions a').click();
  await expect(page.locator('#check-shared-state').getByLabel('Need practice')).toBeChecked();
});
