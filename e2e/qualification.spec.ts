import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { OPTIONAL_KEY } from '../src/lib/optional';
import { PROGRESS_KEY } from '../src/lib/progress';

const guide = '/projects/ascii-art-web/';

test('keyboard only from entry to a private gap, undo and a focused disclosure', async ({ page }) => {
  await page.goto(guide);
  await expect(page.locator('body')).toHaveClass(/enhanced/);
  const key = (key:string) => page.keyboard.press(key);
  await key('Tab');
  await expect(page.getByRole('link',{name:'Skip to content'})).toBeFocused();
  await key('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  await key('Tab');
  await expect(page.getByRole('link',{name:'Start learning'})).toBeFocused();
  await key('Enter');
  await expect(page.locator('#before')).toBeFocused();
  await key('Tab');
  const field=page.locator('#ask-renderer');
  await expect(field.getByLabel('Not assessed')).toBeFocused();
  await key('ArrowRight');
  await expect(field.getByLabel('Need practice')).toBeChecked();
  await expect(field.locator('.recommendation')).toBeVisible();
  await expect(page.locator('#answer-update')).toContainText('practice');
  expect(await field.ariaSnapshot()).toMatch(/radio "Need practice" \[checked\]/);
  await key('Tab');
  await expect(field.getByRole('button',{name:'Undo'})).toBeFocused();
  await key('Enter');
  await expect(field.getByLabel('Not assessed')).toBeFocused();
  await expect(field.locator('.recommendation')).toBeHidden();
  await key('Control+k');
  await expect(page.getByRole('searchbox')).toBeFocused();
  await page.keyboard.type('NW-04');
  await key('Enter');
  await expect(page.locator('#NW-04 summary')).toBeFocused();
  await expect(page.locator('#NW-04 summary')).toBeInViewport();
  await key('Control+k');
  await key('Escape');
  await expect(page.locator('#NW-04 summary')).toBeFocused();
});

test('failed remote reading leaves the local exercise, report and navigation intact', async ({page,context})=>{
  let simulated=0;
  await context.route('https://**/*', async route=>{
    simulated++;
    expect(route.request().headers().referer).toBeUndefined();
    await route.fulfill({status:503,contentType:'text/plain',body:'Reading unavailable in this simulation'});
  });
  await page.goto(guide+'#ask-NW-01');
  const field=page.locator('#ask-NW-01');
  await field.getByLabel('Need practice').check();
  await field.locator('.recommendation a').click();
  const before=await page.evaluate(k=>localStorage.getItem(k),PROGRESS_KEY);
  const opened=page.waitForEvent('popup');
  await page.locator('#uri-authority .resource-link').click();
  const popup=await opened;
  await expect(popup.locator('body')).toContainText('unavailable');
  expect(await popup.evaluate(()=>window.opener===null)).toBe(true);
  await popup.close();
  expect(simulated).toBe(1);
  await page.goBack();
  await expect(field.locator('.recommendation')).toBeVisible();
  await expect(field.getByLabel('Need practice')).toBeChecked();
  expect(await page.evaluate(k=>localStorage.getItem(k),PROGRESS_KEY)).toBe(before);
  expect(page.url()).toMatch(/\/#ask-NW-01$/);
});

test('a future opt-out format stays intact, blocks comparisons and is announced in local controls',async({page})=>{
  await page.goto('/');
  const raw=JSON.stringify({schemaVersion:9,declined:true});
  await page.evaluate(({key,value})=>localStorage.setItem(key,value),{key:OPTIONAL_KEY,value:raw});
  await page.goto('/career/options/?item=OPT-11');
  await expect(page.locator('#storage-warning')).toBeVisible();
  await expect(page.locator('#choice-state')).toContainText('unreadable');
  await expect(page.locator('#planning-form')).toBeHidden();
  await expect(page.locator('#decline')).toBeHidden();
  await page.locator('.sidebar [data-open=storage]').click();
  const dialog=page.getByRole('dialog',{name:'Local progress'});
  await expect(dialog).toContainText('Anyone using this browser');
  await dialog.locator('#reset').click();
  await expect(dialog.locator('#cancel-reset')).toBeFocused();
  const scan=await new AxeBuilder({page}).analyze();
  expect(scan.violations.map(v=>[v.id,v.nodes[0]?.target])).toEqual([]);
  await page.keyboard.press('Enter');
  await expect(dialog.locator('#reset')).toBeFocused();
  await page.keyboard.press('Escape');
  expect(await page.evaluate(k=>localStorage.getItem(k),OPTIONAL_KEY)).toBe(raw);
});

test.describe('small touch viewport',()=>{
  test.use({viewport:{width:320,height:720},hasTouch:true});
  test('a deep guide section and practice control remain usable by touch',async({page})=>{
    await page.goto(guide);
    await expect(page.locator('body')).toHaveClass(/enhanced/);
    await page.getByRole('link',{name:'Self-check',exact:true}).filter({visible:true}).first().tap();
    await expect(page.locator('#self-check h2')).toBeInViewport();
    const field=page.locator('#ask-defense');
    await field.getByText('Need practice').tap();
    await expect(field.locator('.recommendation')).toBeVisible();
    await field.getByRole('button',{name:'Undo'}).tap();
    await expect(field.getByLabel('Not assessed')).toBeChecked();
    await page.getByRole('button',{name:'Open guide menu'}).tap();
    await page.locator('#menu a[href="/checkpoints/"]').tap();
    await expect(page).toHaveURL(/\/checkpoints\/$/);
    await page.goto('/checkpoints/CP12/#topic-1');
    const reminder=page.locator('#topic-1 [data-save-practice]');
    await reminder.tap();
    await expect(reminder).toHaveAttribute('aria-pressed','true');
    await reminder.tap();
    await expect(reminder).toHaveAttribute('aria-pressed','false');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
  });
});
