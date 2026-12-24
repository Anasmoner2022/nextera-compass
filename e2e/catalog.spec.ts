import { expect, test, type Page } from '@playwright/test';
import inventory from '../src/content/inventory.json' with { type: 'json' };

const url = '/projects/';
const rows = (page: Page) => page.locator('li[data-item]:visible');
const filter = (page: Page, name: string) => page.locator(`#catalog-filters select[name="${name}"]`);
const clear = (page: Page) => page.getByRole('button', { name: 'Clear filters', exact: true });
const link = (page: Page, slug: string) => rows(page).locator(`a.catalog-title[href="/projects/${slug}/"]`);

test('all 29 source slugs resolve to a real inventory record or a core draft', async ({ page, request }) => {
  await page.goto(url);
  await expect(rows(page)).toHaveCount(29);
  const links = await rows(page).locator('a.catalog-title').evaluateAll(anchors => anchors.map(a => a.getAttribute('href')));
  expect(links.sort()).toEqual(inventory.projects.map(project => url + project.slug + '/').sort());
  for (const project of inventory.projects) {
    const response = await request.get(url + project.slug + '/');
    expect(response.status(), project.id).toBe(200);
    const html = await response.text();
    expect(html, project.id).toContain('id="report"');
    expect(html, project.id).toContain(project.role !== 'Elective' ? 'id="knowledge"' : 'id="prerequisites"');
  }
});

test('official classification and progression role can be combined independently', async ({ page }) => {
  await page.goto(url);
  await filter(page, 'official').selectOption('Optional');
  await expect(rows(page)).toHaveCount(18);
  await filter(page, 'role').selectOption('Core');
  await expect(rows(page)).toHaveCount(2);
  await expect(link(page, 'ascii-art-web-stylize')).toBeVisible();
  await expect(link(page, 'ascii-art-web-dockerize')).toBeVisible();
  await filter(page, 'official').selectOption('Open');
  await expect(rows(page)).toHaveCount(3);
  await filter(page, 'role').selectOption('Elective');
  await expect(rows(page)).toHaveCount(2);
  await expect(link(page, 'push-swap')).toBeVisible();
  await expect(link(page, 'atm-management-system')).toBeVisible();
  await filter(page, 'role').selectOption('Path B');
  await expect(rows(page)).toHaveCount(2);
  await expect(link(page, 'tetris-optimizer')).toBeVisible();
  await expect(link(page, 'my-ls-1')).toBeVisible();
});

test('guide status distinguishes inventory, draft and a recoverable empty reviewed selection', async ({ page }) => {
  await page.goto(url);
  await page.locator('#more-filters > summary').click();
  await filter(page, 'status').selectOption('Draft guide');
  await expect(rows(page)).toHaveCount(29);
  await filter(page, 'role').selectOption('Elective');
  await expect(rows(page)).toHaveCount(18);
  await filter(page, 'role').selectOption('');
  await filter(page, 'status').selectOption('Inventory only');
  await expect(rows(page)).toHaveCount(0);
  await expect(link(page, 'ascii-art-web')).toHaveCount(0);
  await filter(page, 'status').selectOption('Reviewed guide');
  await expect(rows(page)).toHaveCount(0);
  await clear(page).first().click();
  await expect(rows(page)).toHaveCount(29);
  await expect(filter(page, 'status')).toHaveValue('');
  await page.locator('#query').fill('HTTP');
  if (!await filter(page, 'status').isVisible()) await page.locator('#more-filters > summary').click();
  await filter(page, 'status').selectOption('Draft guide');
  await expect(link(page, 'ascii-art-web')).toBeVisible();
  await page.locator('#query').fill('P03');
  await expect(rows(page)).toHaveCount(1);
  await expect(rows(page)).toContainText('Draft guide');
  await link(page, 'ascii-art-web').click();
  await expect(page.locator('.draft')).toHaveText('Draft');
  await expect(page.locator('#knowledge')).toBeVisible();
});

test('direct filters restore on Back, including search, family, language, domain and official weeks', async ({ page }) => {
  const params = new URLSearchParams({
    q: 'docker', official: 'Optional', role: 'Core', family: 'ASCII Art',
    domain: 'Software Delivery', language: 'Go', duration: '1', status: 'Draft guide',
  });
  await page.goto(url + '?' + params);
  await expect(rows(page)).toHaveCount(1);
  await link(page, 'ascii-art-web-dockerize').click();
  await expect(page.locator('h1')).toContainText('Dockerize');
  await expect(page.locator('.draft')).toHaveText('Draft');
  await expect(page.locator('#prerequisites')).toContainText('P04');
  await expect(page.locator('#prerequisites')).toContainText('P03');
  await page.goBack();
  await expect(rows(page)).toHaveCount(1);
  await expect(page.locator('#query')).toHaveValue('docker');
  for (const [name, value] of params) {
    if (name !== 'q') await expect(filter(page, name)).toHaveValue(value);
  }
  await clear(page).first().click();
  await expect(rows(page)).toHaveCount(29);
  await expect(page.locator('#query')).toHaveValue('');
  await expect(page).toHaveURL(/\/projects\/$/);
});

test('mobile search preserves the Visualizations elective and separate private work and audit notes', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(url);
  await page.locator('#query').fill('visualizations');
  await expect(rows(page)).toHaveCount(1);
  await expect(rows(page)).toContainText('Elective');
  await expect(page).toHaveURL(/[?&]q=visualizations(?:&|$)/);
  await link(page, 'groupie-tracker-vizualisations').click();
  await expect(page.locator('h1')).toContainText('Visualizations');
  await expect(page.locator('#prerequisites')).toContainText('P06');
  await expect(page.locator('#report #work')).toHaveValue('');
  await expect(page.locator('#report #audit')).toHaveValue('');
  await page.locator('#report #work').selectOption('working');
  await page.locator('#report #audit').selectOption('pending');
  await page.reload();
  await expect(page.locator('#report #work')).toHaveValue('working');
  await expect(page.locator('#report #audit')).toHaveValue('pending');
  await page.goBack();
  await expect(page.locator('#query')).toHaveValue('visualizations');
  await expect(rows(page)).toHaveCount(1);
  await clear(page).first().click();
  await expect(rows(page)).toHaveCount(29);
});
