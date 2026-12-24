import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { PROGRESS_KEY } from '../src/lib/progress';
import guide from '../src/content/p03.json' with { type: 'json' };

const url = '/projects/ascii-art-web/';
const prompt = (page: Page, id: string) => page.locator('#ask-' + id);
const mobile = { width: 390, height: 844 };
const dialog = (page: Page) => page.getByRole('dialog');

test('guest opens the draft, with intact references, no automatic writes or offsite requests', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', err => errors.push(err.message));
  page.on('requestfailed', request => errors.push(request.url()));
  page.on('response', response => { if (response.status() >= 400) errors.push(response.url()) });
  page.on('request', request => {
    if (new URL(request.url()).hostname !== '127.0.0.1') errors.push(request.url());
  });
  await page.goto(url);
  await expect(page.getByRole('heading', { name: 'ASCII Art Web', exact: true })).toBeVisible();
  await expect(page.locator('body')).toHaveClass(/enhanced/);
  await expect(page.locator('.draft')).toBeVisible();
  await expect(page.locator('#official')).toContainText('unconfirmed');
  await expect(page.locator('#knowledge')).toContainText('Group-level preview');
  await expect(page.locator('#resources')).toContainText('pending');
  await expect(page.locator('.resource-link')).toHaveCount(guide.resources.length);
  await expect(page.locator('.topic')).toHaveCount(guide.topics.length);
  await expect(page.locator('[data-prompt]')).toHaveCount(8);
  expect(await page.evaluate(key => localStorage.getItem(key), PROGRESS_KEY)).toBeNull();
  expect(await page.evaluate(() => {
    const ids = Array.from(document.querySelectorAll('[id]'), el => el.id);
    return [...ids.filter((id, i) => ids.indexOf(id) !== i),
      ...Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'), a => a.hash.slice(1))
        .filter(id => !ids.includes(id))];
  })).toEqual([]);
  await expect(page.locator('main')).not.toContainText(/\d+%|passed audit|unlocked/i);
  expect(errors).toEqual([]);
});

test('keyboard search, no results, escape, deep links and Back', async ({ page }) => {
  await page.goto(url);
  await page.keyboard.press('Control+k');
  const box = page.getByRole('searchbox');
  await expect(box).toBeFocused();
  await box.fill('no topic for this phrase');
  await expect(dialog(page).getByRole('status')).toContainText('No matches');
  await page.getByRole('button', { name: 'Clear search' }).click();
  await expect(box).toHaveValue('');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Search guide' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Search guide' })).toBeFocused();
  await page.keyboard.press('Control+k');
  await box.fill('HTTP');
  await expect(dialog(page).getByRole('link', { name: /P03 .*Project.*ASCII Art Web/ })).toBeVisible();
  await box.fill('NW-04');
  await box.press('Enter');
  await expect(dialog(page)).toHaveCount(0);
  await expect(page.locator('#NW-04')).toHaveAttribute('open', '');
  await expect(page.locator('#NW-04 summary')).toBeFocused();
  await page.getByRole('link', { name: 'CP04 practice' }).click();
  await expect(page.locator('#CP04')).toBeInViewport();
  await page.goBack();
  await expect(page.locator('#NW-04 summary')).toBeInViewport();
  await page.reload();
  await expect(page.locator('#NW-04')).toHaveAttribute('open', '');
});

test('each reported gap points to the right section, can be undone, and survives reload', async ({ page }) => {
  await page.goto(url + '#self-check');
  await expect(page.locator('#advice-copy')).toContainText('unanswered');
  for (const t of guide.topics) {
    const item = prompt(page, t.id);
    await item.getByLabel('Need practice').check();
    await expect(item).toContainText(t.practice);
    await expect(item.getByRole('link')).toHaveAttribute('href', '#' + t.resources[0]);
    await item.getByRole('button', { name: 'Undo' }).click();
    await expect(item.getByLabel('Not assessed')).toBeChecked();
    await expect(item.locator('.recommendation')).toBeHidden();
  }
  const http = prompt(page, 'NW-04');
  await http.getByLabel('Need practice').check();
  await http.getByRole('link').click();
  await expect(page.locator('#http-messages')).toBeInViewport();
  await page.reload();
  await expect(http.getByLabel('Need practice')).toBeChecked();
  await expect(page.locator('#advice-actions')).toContainText('HTTP messages');
  await page.getByRole('link', { name: 'Practice · HTTP messages' }).click();
  await expect(http).toBeInViewport();
});

test('an unknown or gap prevents a positive P04 suggestion, including prerequisites and defense', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('link', { name: 'Start learning' }).click();
  await expect(prompt(page, 'renderer')).toBeInViewport();
  for (const answer of await page.getByLabel('Can demonstrate', {exact:true}).all()) await answer.check();
  await expect(page.locator('#advice-title')).toContainText('Review the P04 prerequisites');
  await expect(page.locator('.check-summary')).toContainText('All 8 prompts answered');
  await expect(page.locator('.next-card')).toContainText('01Edu Optional');
  await expect(page.locator('.next-card')).toContainText('Required for NextEra');
  await prompt(page, 'defense').getByLabel('Need practice').check();
  await expect(page.locator('#advice-title')).toContainText('Revisit');
  await prompt(page, 'renderer').getByLabel('Not assessed').check();
  await prompt(page, 'defense').getByLabel('Can demonstrate').check();
  await expect(page.locator('#advice-actions')).toContainText('P02 renderer');
});

test('branch changes keep evidence, export is private, reset is confirmed and scoped', async ({ page }) => {
  await page.goto(url);
  await page.evaluate(() => localStorage.setItem('other', 'keep'));
  await prompt(page, 'TD-03').getByLabel('Need practice').check();
  for (const branch of ['A', 'B']) {
    await page.locator('.sidebar .path-picker').click();
    await page.getByRole('radio', { name: 'Path ' + branch }).check();
    await dialog(page).getByText('Done').click();
    await page.reload();
    await expect(page.locator('.sidebar .path-picker')).toContainText('Path ' + branch);
    await expect(prompt(page, 'TD-03').getByLabel('Need practice')).toBeChecked();
  }
  await page.locator('.sidebar .nav-foot button').click();
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByText('Export JSON').click()]);
  const stream = await download.createReadStream();
  let json = '';
  for await (const chunk of stream) json += chunk.toString();
  expect(JSON.parse(json)).toMatchObject({ path: 'B', answers: { 'TD-03': 'practice' }, source: 'self-reported' });
  await page.getByText('Reset local data').click();
  await page.getByText('Cancel').click();
  await expect(prompt(page, 'TD-03').getByLabel('Need practice')).toBeChecked();
  await page.getByText('Reset local data').click();
  await page.getByText('Delete my data').click();
  await page.reload();
  await expect(page.locator('.sidebar .path-picker')).toContainText('Choose a path');
  await expect(page.getByLabel('Not assessed').and(page.locator(':checked'))).toHaveCount(8);
  expect(await page.evaluate(() => localStorage.getItem('other'))).toBe('keep');
});

test('blocked storage keeps the learning journey available', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('denied') } }));
  await page.goto(url);
  await expect(page.locator('#storage-warning')).toContainText('this tab');
  await prompt(page, 'NW-01').getByLabel('Need practice').check();
  await expect(prompt(page, 'NW-01').getByRole('link')).toBeVisible();
  await page.reload();
  await expect(prompt(page, 'NW-01').getByLabel('Not assessed')).toBeChecked();
});

test('older local answers stay untouched and visible as a warning until explicit reset', async ({ page }) => {
  await page.goto(url);
  const old = JSON.stringify({ schemaVersion: 0, legacyAnswer: 'example' });
  await page.evaluate(({key,old}) => localStorage.setItem(key, old), { key: PROGRESS_KEY, old });
  await page.reload();
  await expect(page.locator('#storage-warning')).toContainText('preserved');
  await prompt(page, 'renderer').getByLabel('Need practice').check();
  expect(await page.evaluate(key => localStorage.getItem(key), PROGRESS_KEY)).toBe(old);
  await page.getByRole('button', { name: 'Manage data' }).click();
  await dialog(page).getByText('Reset local data').click();
  await dialog(page).getByText('Delete my data').click();
  await expect(page.locator('#storage-warning')).toBeHidden();
  expect(await page.evaluate(key => localStorage.getItem(key), PROGRESS_KEY)).toBeNull();
});

test('mobile learner follows the HTTP exercise, reads a resource and returns to the matching check', async ({ page }) => {
  await page.setViewportSize({width: 320, height: 640});
  await page.goto(url + '#NW-04');
  await page.getByRole('link', { name: 'Read a sample request and response' }).click();
  await expect(page.locator('#sample-http')).toBeInViewport();
  await expect(page.locator('.lab pre').first()).toContainText('POST /tag HTTP/1.1');
  await page.getByRole('link', { name: 'Review HTTP messages' }).click();
  await page.locator('#NW-04 a[href="#http-messages"]').click();
  await expect(page.locator('#http-messages')).toContainText('Editorial review pending');
  await page.locator('#http-messages a[href="#NW-04"]').click();
  await page.locator('#NW-04').getByText('Check your understanding').click();
  await expect(prompt(page, 'NW-04')).toBeInViewport();
  await prompt(page, 'NW-04').getByLabel('Need practice').check();
  await page.getByRole('link', { name: 'Review next step' }).click();
  await expect(page.locator('#advice-actions')).toContainText('Practice · HTTP messages');
  await expect(page.locator('#advice-actions')).toContainText('Check · P02 renderer');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('mobile menu, knowledge and checkpoint links plus reflow at 320px', async ({ page }) => {
  await page.setViewportSize(mobile);
  await page.goto(url);
  await page.getByRole('button', { name: 'Open guide menu' }).click();
  await dialog(page).getByRole('link', { name: 'Checkpoints' }).click();
  await expect(page.locator('.policy')).toContainText('3 hours each · Individual · No AI');
  await page.getByRole('link', {name:'Review NW-01'}).click();
  await expect(page.locator('#NW-01')).toHaveAttribute('open', '');
  await page.locator('#NW-01').getByText('Check your understanding').click();
  await prompt(page, 'NW-01').getByLabel('Need practice').check();
  for (const width of [320, 375, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  }
});

test('text, references and disclosure content remain available without scripts', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(url);
  await page.locator('#NW-04 summary').click();
  await expect(page.getByText('Read a raw HTTP/1.1 request and explain the response it receives.')).toBeVisible();
  await expect(page.locator('a.resource-link').first()).toBeVisible();
  await expect(page.locator('#official')).toContainText('subject');
  await context.close();
});

test('automated accessibility checks on the guide, expanded topic and mobile menu', async ({ page }) => {
  await page.goto(url + '#NW-04');
  await prompt(page, 'NW-04').getByLabel('Need practice').check();
  const scan = async () => {
    const report = await new AxeBuilder({page}).analyze();
    expect.soft(report.violations.map(v => [v.id, v.nodes.map(n => n.target), v.nodes[0]?.failureSummary])).toEqual([]);
  };
  await scan();
  await page.setViewportSize(mobile);
  await page.getByRole('button', { name: 'Open guide menu' }).click();
  await scan();
});
