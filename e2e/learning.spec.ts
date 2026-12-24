import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { PREPARATION_KEY } from '../src/lib/preparation';
import { PROGRESS_KEY } from '../src/lib/progress';

test('search by alias, group code, project, domain and common or extended scope',async({page})=>{
  await page.goto('/knowledge/');
  await expect(page.locator('#domains a')).toHaveCount(16);
  const input=page.locator('#knowledge-query');
  const rows=page.locator('#group-results li:visible');
  await input.fill('BFS');
  await expect(rows).toContainText(['AL-05']);
  await input.fill('ds02');
  await expect(rows).toHaveCount(1);
  await input.press('Enter');
  await expect(rows.locator('a')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/knowledge\/DS-02\/$/);
  await expect(page.locator('#depth')).toContainText('hash table');
  await page.goBack();
  await expect(input).toHaveValue('ds02');
  await input.fill('doesnotexist');
  await expect(page.locator('#no-groups')).toBeVisible();
  await page.locator('#clear-knowledge').click();
  await expect(input).toBeFocused();
  await page.locator('[name=domain]').selectOption('OS');
  await expect(rows).toHaveCount(12);
  await page.locator('[name=scope]').selectOption('B');
  await expect(rows).toContainText(['OS-09','OS-10']);
  await page.locator('[name=scope]').selectOption('common');
  await expect(rows).toHaveCount(10);
  await page.locator('[name=scope]').selectOption('A');
  await rows.filter({hasText:'OS-08'}).locator('a').click();
  await expect(page.locator('#depth')).toContainText('Path A');
  await expect(page.locator('#readings')).toContainText('in P07A · Path A');
  await page.goto('/knowledge/?project=P03');
  await expect(rows.filter({hasText:'NW-04'})).toHaveCount(1);
  await page.locator('#clear-knowledge').click();
  await page.locator('[name=scope]').selectOption('recommended');
  await expect(rows.filter({hasText:'DS-02'})).toHaveCount(1);
});

test('follow a project gap to a source, its group and back to the guide',async({page})=>{
  await page.goto('/projects/ascii-art-web/#ask-NW-04');
  const prompt=page.locator('#ask-NW-04');
  await prompt.getByLabel('Need practice').check();
  await prompt.getByRole('link').click();
  await page.locator('.resources li:target a[href="/knowledge/NW-04/"]').first().click();
  await expect(page.locator('#practice')).toContainText('Evidence to bring');
  const reading=page.locator('#readings .reading').first();
  await expect(reading.locator('a').first()).toHaveAttribute('href',/^https:/);
  await reading.locator('.source-note').click();
  await expect(page.locator('.resources li:target')).toContainText('Evidence');
  await expect(prompt.getByLabel('Need practice')).toBeChecked();
  await page.locator('#NW-04 summary').click();
  await page.locator('#NW-04 a[href="/knowledge/NW-04/"]').click();
  await page.locator('#projects a[href$="#NW-04"]').first().click();
  await expect(page.locator('#NW-04')).toHaveAttribute('open','');
});

test('mobile navigation, common month, practice, both path windows and reverse link',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  await page.getByRole('button',{name:'Open menu'}).click();
  await page.locator('#menu a[href="/checkpoints/"]').click();
  await expect(page.locator('.month-card')).toHaveCount(6);
  await expect(page.locator('.cp-entry')).toHaveCount(12);
  await page.locator('.month-card a[href="/checkpoints/month/4/"]').click();
  await expect(page.locator('.outline-topic a[href^="https:"]')).not.toHaveCount(0);
  await page.locator('.learn a[href="/checkpoints/CP08/"]').first().click();
  await expect(page.locator('.cp-rules')).toContainText(/3 hours.*Individual.*No AI/);
  const topic=page.locator('#topic-2');
  await topic.locator('summary').press('Enter');
  await expect(topic.locator('.time-note')).toHaveCount(2);
  await expect(topic.locator('.time-note')).toContainText(['Path A','Path B']);
  await topic.locator('a[href="/knowledge/AL-05/"]').click();
  await page.locator('.learn a[href="/checkpoints/CP08/#topic-2"]').click();
  await expect(topic).toBeInViewport();
  await topic.locator('.task-links a').click();
  await expect(page.locator('#practice')).toBeInViewport();
  await page.keyboard.press('Control+k');
  const box=page.locator('#search input');
  await box.fill('CP12');
  await box.press('Enter');
  await expect(page).toHaveURL(/checkpoints\/CP12\/$/);
  await expect(page.locator('#remediation')).toContainText('campus confirmation');
});

test('reminders persist independently across paths and pages without changing P03 evidence',async({page})=>{
  await page.goto('/projects/ascii-art-web/');
  await page.locator('#ask-defense').getByLabel('Can demonstrate').check();
  const record=()=>page.evaluate(k=>localStorage.getItem(k),PROGRESS_KEY);
  const before=await record();
  expect(before).toBeTruthy();
  await page.goto('/checkpoints/CP08/');
  const save=page.locator('#topic-2 [data-save-practice]');
  await save.press('Space');
  await expect(save).toHaveAttribute('aria-pressed','true');
  expect(await record()).toBe(before);
  await page.goto('/journey/');
  await page.locator('[data-route-choice][value=B]').check();
  await page.goto('/');
  await expect(page.locator('#saved-practice li:visible')).toHaveCount(1);
  await page.goto('/checkpoints/');
  await page.locator('#saved-practice li:visible a').click();
  await expect(save).toHaveAttribute('aria-pressed','true');
  await save.click();
  await page.reload();
  await expect(save).toHaveAttribute('aria-pressed','false');
  expect(JSON.parse((await record())!)).toEqual({...JSON.parse(before!),path:'B'});
  await expect(page.locator('.learn')).not.toContainText(/\d+%|verified mastery|official pass/i);
});

test('practice reminders export separately and clear only on confirmed reset',async({page})=>{
  await page.goto('/checkpoints/CP01/');
  const button=page.locator('[data-save-practice]').first();
  await button.click();
  await page.locator('.sidebar .nav-foot button').click();
  const [download]=await Promise.all([page.waitForEvent('download'),page.getByText('Export JSON').click()]);
  const stream=await download.createReadStream();
  let json='';
  for await (const chunk of stream) json+=chunk.toString();
  expect(JSON.parse(json)).toMatchObject({
    preparation:{source:'self-reported',practice:['CP01#topic-1']},answers:{},history:{reports:{}}
  });
  await page.locator('#reset').click();
  await page.locator('#cancel-reset').click();
  await expect(button).toHaveAttribute('aria-pressed','true');
  await page.locator('#reset').click();
  await page.locator('#delete-data').click();
  await page.reload();
  await expect(button).toHaveAttribute('aria-pressed','false');
  expect(await page.evaluate(k=>localStorage.getItem(k),PREPARATION_KEY)).toBeNull();
});

test('keeps unreadable practice records intact and warns before leaving',async({page})=>{
  await page.addInitScript(k=>localStorage.setItem(k,'unrecognized'),PREPARATION_KEY);
  await page.goto('/checkpoints/CP07/');
  await page.locator('[data-save-practice]').first().click();
  await expect(page.locator('.learn [data-storage-note]')).toContainText('temporary');
  expect(await page.evaluate(k=>localStorage.getItem(k),PREPARATION_KEY)).toBe('unrecognized');
});

for(const [layout,urls] of Object.entries({
  desktop:['/knowledge/','/knowledge/domain/DM/','/knowledge/OS-08/','/checkpoints/month/4/'],
  mobile:['/knowledge/?q=maps','/checkpoints/','/checkpoints/CP12/']
}))test(layout+' learning views pass automated accessibility checks and reflow',async({page})=>{
  test.setTimeout(100_000);
  for(const url of urls){
    await page.setViewportSize({width:layout==='desktop'?1440:390,height:850});
    await page.goto(url);
    await expect(page.locator('body')).toHaveClass(/enhanced/);
    await page.locator('.learn details').evaluateAll(list=>list.forEach(el=>el.setAttribute('open','')));
    const scan=await new AxeBuilder({page}).analyze();
    expect.soft(scan.violations.map(v=>[url,v.id,v.nodes[0]?.target,v.nodes[0]?.failureSummary])).toEqual([]);
    await page.setViewportSize({width:320,height:760});
    expect.soft(await page.evaluate(()=>document.documentElement.scrollWidth),url).toBeLessThanOrEqual(320);
  }
});
