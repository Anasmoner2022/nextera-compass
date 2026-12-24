import { expect, test, type Page } from '@playwright/test';
import { HISTORY_KEY } from '../src/lib/history';
import { PROGRESS_KEY } from '../src/lib/progress';

const guide = '/projects/ascii-art-web/';
const saved = (page: Page, key: string) => page.evaluate(k => localStorage.getItem(k), key);
const current = (page: Page) => page.getByRole('combobox', { name: 'Choose current project' });
const week = (page: Page) => page.getByRole('combobox', { name: 'Study week' });

async function selectPath(page: Page, path: 'A' | 'B') {
  const trigger = page.locator('.sidebar .path-picker');
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Your Phase 1 path' });
  await dialog.getByRole('radio', { name: 'Path ' + path }).check();
  await dialog.getByRole('button', { name: 'Done' }).click();
  await expect(trigger).toContainText('Path ' + path);
}

async function exportData(page: Page) {
  await page.getByRole('button', { name: 'Manage local data' }).click();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Export JSON' }).click(),
  ]);
  const stream = await download.createReadStream();
  let json = '';
  for await (const chunk of stream) json += chunk.toString();
  return JSON.parse(json);
}

test('mobile Home starts unreported and shows only the selected relative checkpoint target', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await expect(page.locator('#resume')).toHaveAttribute('href', '/journey/');
  await expect(page.locator('#priority')).toHaveAttribute('href', '/projects/go-reloaded/');
  await expect(current(page)).toHaveValue('');
  await expect(week(page)).toHaveValue('');
  const target = page.locator('#checkpoint-plan [data-week]:visible');
  await expect(target).toHaveCount(0);
  expect(await saved(page, PROGRESS_KEY)).toBeNull();
  expect(await saved(page,'nextera-compass:p10:v1')).toBeNull();
  expect(await saved(page, HISTORY_KEY)).toBeNull();
  await week(page).selectOption('5');
  await expect(target).toContainText('CP03 · Week 6');
  await page.reload();
  await expect(week(page)).toHaveValue('5');
  await expect(target.getByRole('link')).toHaveAttribute('href', guide + '#CP03');
  await week(page).selectOption('8');
  await expect(target).toContainText('CP04 · Week 8');
  await week(page).selectOption('25');
  await expect(target).toHaveCount(0);
  await expect(page.locator('#late-week')).toContainText('12 target weeks');
  await week(page).selectOption('');
  await expect(page.locator('#late-week')).toBeHidden();
});

test('M1 storage carries over to Home and the draft without rewriting the original answers', async ({ page }) => {
  const original = JSON.stringify({
    project: 'P03', source: 'self-reported', schemaVersion: 1, contentRevision: 1, promptRevision: 1,
    path: 'B', answers: { renderer: 'demonstrate', 'TD-03': 'practice' },
  });
  await page.goto('/');
  await page.evaluate(([key, data]) => localStorage.setItem(key, data), [PROGRESS_KEY, original] as const);
  await page.reload();
  await expect(page.locator('#route-task')).toContainText('Path B');
  const gap = page.locator('#gaps a[href="' + guide + '#ask-TD-03"]');
  await expect(gap).toBeVisible();
  await current(page).selectOption('P03');
  await expect(page.locator('#priority')).toHaveAttribute('href', guide + '#ask-TD-03');
  await gap.click();
  await expect(page.locator('#ask-TD-03').getByLabel('Need practice')).toBeChecked();
  await expect(page.locator('#ask-renderer').getByLabel('Can demonstrate')).toBeChecked();
  await expect(page.locator('#report [data-pin]')).toHaveText('Clear current project');
  expect(await saved(page, PROGRESS_KEY)).toBe(original);
});

test('switching A to B and back changes priorities while keeping both project histories', async ({ page }) => {
  await page.goto('/projects/net-cat/');
  await selectPath(page, 'A');
  await page.getByRole('button', { name: 'Set as current project' }).click();
  await page.locator('#work').selectOption('done');
  await page.locator('#audit').selectOption('pending');
  await page.getByRole('link', { name: 'View my activity' }).click();
  await expect(current(page)).toHaveValue('P07A');
  await expect(page.locator('#priority')).toHaveAttribute('href', '/projects/net-cat/#report');
  await selectPath(page, 'B');
  await expect(page.locator('#current-note')).toContainText('other path');
  await expect(page.locator('#resume')).toHaveAttribute('href', '/journey/');
  await expect(page.locator('#priority')).toHaveAttribute('href', '/#current-project');
  await page.goto('/projects/tetris-optimizer/');
  await page.locator('#work').selectOption('working');
  await selectPath(page, 'A');
  await page.goto('/');
  await expect(current(page)).toHaveValue('P07A');
  await expect(page.locator('#resume')).toHaveAttribute('href', '/projects/net-cat/');
  const a = page.locator('#reports a[href="/projects/net-cat/#report"]');
  const b = page.locator('#reports a[href="/projects/tetris-optimizer/#report"]');
  await expect(a).toContainText('Work finished · Follow-up needed');
  await expect(b).toContainText('Other path · In progress');
  await page.getByRole('button', { name: 'Clear current project' }).click();
  await page.reload();
  await expect(current(page)).toHaveValue('');
  await expect(b).toBeVisible();
  await a.click();
  await expect(page.locator('#work')).toHaveValue('done');
  await expect(page.locator('#audit')).toHaveValue('pending');
});

test('Home exports both stores and resets only Compass data after confirmation', async ({ page }) => {
  await page.goto('/projects/forum/');
  await page.locator('#ask-defense').getByLabel('Need practice').check();
  await page.goto(guide);
  await page.evaluate(() => localStorage.setItem('unrelated', 'keep'));
  await selectPath(page, 'A');
  await page.locator('#ask-NW-04').getByLabel('Need practice').check();
  await page.locator('#work').selectOption('working');
  await page.locator('#report [data-pin]').click();
  await page.goto('/journey/#check-queue');
  await page.locator('[data-check="queue"]').getByLabel('Need practice').check();
  await page.goto('/');
  await week(page).selectOption('6');
  const data = await exportData(page);
  expect(data).toMatchObject({
    path: 'A', source: 'self-reported', answers: { 'NW-04': 'practice' },
    guides: { P10: {project:'P10',source:'self-reported',answers:{defense:'practice'}} },
    history: {
      schemaVersion: 1, contentRevision: 1, promptRevision: 1, source: 'self-reported',
      current: 'P03', week: 6, reports: { P03: { work: 'working' } }, checks: { queue: 'practice' },
    },
  });
  expect(data).not.toHaveProperty('unrelated');
  await page.locator('#reset').click();
  await page.locator('#cancel-reset').click();
  expect(await saved(page, HISTORY_KEY)).not.toBeNull();
  expect(await saved(page, PROGRESS_KEY)).not.toBeNull();
  await page.locator('#reset').click();
  await page.locator('#delete-data').click();
  await expect(page.locator('#data-result')).toContainText('cleared');
  await page.reload();
  expect(await saved(page, HISTORY_KEY)).toBeNull();
  expect(await saved(page, PROGRESS_KEY)).toBeNull();
  expect(await saved(page, 'nextera-compass:p10:v1')).toBeNull();
  expect(await saved(page, 'unrelated')).toBe('keep');
  await expect(current(page)).toHaveValue('');
  await expect(week(page)).toHaveValue('');
  await expect(page.locator('#gaps')).toBeHidden();
  await expect(page.locator('#reports a')).toHaveCount(0);
});

test('malformed and newer history remain exportable without adopting or overwriting old reports', async ({ page }) => {
  await page.goto('/');
  await current(page).selectOption('P03');
  const future = { ...JSON.parse((await saved(page, HISTORY_KEY))!), schemaVersion: 99 };
  for (const raw of ['{', JSON.stringify(future)]) {
    await page.evaluate(([key, data]) => localStorage.setItem(key, data), [HISTORY_KEY, raw] as const);
    await page.reload();
    await expect(page.locator('#storage-warning')).toContainText('preserved');
    await expect(current(page)).toHaveValue('');
    await current(page).selectOption('P01');
    await expect(page.locator('#resume')).toHaveAttribute('href', '/projects/go-reloaded/');
    expect(await saved(page, HISTORY_KEY)).toBe(raw);
    expect((await exportData(page)).history).toMatchObject({ current: 'P01', preservedData: raw });
    await page.keyboard.press('Escape');
  }
});

test('blocked storage keeps in-page choices and local export available', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new DOMException('denied', 'SecurityError'); },
  }));
  await page.goto('/');
  await expect(page.locator('#storage-warning')).toBeVisible();
  await selectPath(page, 'B');
  await current(page).selectOption('P07B');
  await expect(page.locator('#resume')).toHaveAttribute('href', '/projects/tetris-optimizer/');
  expect(await exportData(page)).toMatchObject({ path: 'B', history: { current: 'P07B' } });
  await page.reload();
  await expect(current(page)).toHaveValue('');
  await expect(page.locator('.sidebar .path-picker')).toContainText('Choose a path');
});

test('quota failure keeps the last successful save and exports the unsaved edit', async ({ page }) => {
  await page.goto('/');
  await current(page).selectOption('P01');
  const savedBefore = await saved(page, HISTORY_KEY);
  expect(savedBefore).not.toBeNull();
  await page.evaluate(() => {
    Storage.prototype.setItem = () => { throw new DOMException('quota', 'QuotaExceededError'); };
  });
  await week(page).selectOption('8');
  await expect(page.locator('#storage-warning')).toBeVisible();
  expect(await saved(page, HISTORY_KEY)).toBe(savedBefore);
  expect((await exportData(page)).history).toMatchObject({ current: 'P01', week: 8 });
  await page.reload();
  await expect(current(page)).toHaveValue('P01');
  await expect(week(page)).toHaveValue('');
});
