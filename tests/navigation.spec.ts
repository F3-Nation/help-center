import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
const noticeFixture = JSON.parse(readFileSync(new URL('../src/data/notices.json', import.meta.url), 'utf8')).find((notice: { status: string }) => notice.status === 'active');

test.beforeEach(async ({ page }) => { await page.goto('./'); });

test('related articles stay in the reader and Escape restores results', async ({ page }) => {
  const handbook = page.locator('[data-reader-link][href$="/pax/slackbot-guide/"]');
  await handbook.click();
  await page.getByRole('link', { name: 'Calendar views and filters', exact: true }).click();
  await expect(page.locator('#reader-title')).toHaveText('Make the Slack calendar work for you');
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('#reader-new-tab')).toHaveAttribute('href', /\/pax\/calendar-views\/$/);
  await page.keyboard.press('Escape');
  await expect(page.locator('#reader')).not.toBeVisible();
  await expect(handbook).toBeFocused();
});

test('search provides highlighted excerpts and section jumps', async ({ page }) => {
  await page.locator('#search').fill('How often do calendar images update');
  const result = page.locator('#articles article:visible').first();
  await expect(result.locator('.search-match mark').first()).toBeVisible();
  await result.locator('.search-section').click();
  await expect(page.locator('#reader')).toBeVisible();
  await expect(page.locator('.reader-article:visible #update-frequencies-at-a-glance')).toBeInViewport();
});

test('choosing a topic clears the query and shows that topic', async ({ page }) => {
  await page.locator('#search').fill('calendar');
  await page.getByRole('button', { name: 'Handbooks', exact: true }).click();
  await expect(page.locator('#search')).toHaveValue('');
  await expect(page.locator('#heading')).toHaveText('Handbooks');
  await expect(page.locator('#articles article:visible')).toHaveCount(2);
});

test('phone search makes room for results and Done restores browsing', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 500 });
  await page.locator('#search').focus();
  await expect(page.locator('main > aside')).not.toBeVisible();
  await expect(page.locator('.hero h1')).not.toBeVisible();
  await page.locator('#search').fill('calendar');
  await expect(page.locator('#articles article:visible').first()).toBeInViewport();
  await page.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(page.locator('main > aside')).toBeVisible();
  await expect(page.locator('#search')).toHaveValue('calendar');
});

test('external websites have new-tab notices in reader and standalone articles', async ({ page }) => {
  await page.locator('[data-reader-link][href$="/pax/f3-me-quick-guide/"]').click();
  const external = page.locator('.reader-article:visible a[href="https://me.f3nation.com/"]').first();
  await expect(external).toHaveAttribute('target', '_blank');
  await expect(external).toHaveAttribute('rel', /noopener/);
  await expect(external).toContainText('opens in a new tab');
  await page.goto('pax/f3-me-quick-guide/');
  await expect(page.locator('.sl-markdown-content a[href="https://me.f3nation.com/"]').first()).toHaveAttribute('target', '_blank');
});

test('mobile results scroll beneath stationary search controls', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 500 });
  await page.locator('#search').fill('calendar');
  const searchTop = (await page.locator('#search').boundingBox())!.y;
  await page.locator('main').evaluate(el => { el.scrollTop = 350; });
  await expect.poll(() => page.locator('main').evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  expect((await page.locator('#search').boundingBox())!.y).toBe(searchTop);
});

test('compact audience selector and empty-state reset', async ({ page }) => {
  const initialArticleCount = await page.locator('#articles article:visible').count();
  const audience = page.getByRole('combobox', { name: 'Filter articles by audience' });
  await expect(audience.locator('option:checked')).toHaveText('Role: Everyone');
  await expect(page.getByRole('button', { name: 'Clear all filters' })).not.toBeVisible();
  await audience.selectOption('PAX');
  await page.locator('#search').fill('zzzznomatchingarticle');
  await page.getByRole('button', { name: 'Clear all filters' }).click();
  await expect(audience).toHaveValue('');
  await expect(page.locator('#search')).toHaveValue('');
  await expect(page.locator('#articles article:visible')).toHaveCount(initialArticleCount);
});

test('mobile topic dropdown replaces buttons and stays synchronized on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('#topics')).not.toBeVisible();
  await page.locator('#topic-select').selectOption('Handbooks');
  await expect(page.locator('#heading')).toHaveText('Handbooks');
  await expect(page.locator('#articles article:visible')).toHaveCount(2);
  await page.setViewportSize({ width: 1200, height: 844 });
  await expect(page.getByRole('button', { name: 'Handbooks', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#topic-select')).not.toBeVisible();
});

test('search passage links reveal matching instructions in a hidden tab', async ({ page }) => {
  await page.locator('#search').fill('Start Date Override');
  const result = page.locator('#articles article:visible').filter({ has: page.locator('a[data-reader-link][href$="/pax/f3-me-quick-guide/"]') });
  await result.locator('.search-section').click();
  const article = page.locator('.reader-article:visible');
  await expect(article.getByRole('tab', { name: 'In Slack', exact: true })).toHaveAttribute('aria-selected', 'true');
  await expect(article.getByRole('tabpanel').filter({ hasText: 'Start Date Override' })).toBeVisible();
  await expect(page.locator('#reader-new-tab')).toHaveAttribute('href', /\/pax\/f3-me-quick-guide\/$/);
});

test('two-word searches offer partial matches', async ({ page }) => {
  await page.locator('#search').fill('calendar zzzzqq');
  await expect(page.locator('#heading')).toHaveText('Closest matches across all articles');
  await expect(page.locator('#articles article:visible').first()).toBeVisible();
});

test('role filters apply before and during search without losing the query', async ({ page }) => {
  const audience = page.locator('#audience');
  const admin = page.locator('#articles article').filter({ has: page.locator('a[href$="/admin/install-connect/"]') });
  const pax = page.locator('#articles article').filter({ has: page.locator('a[href$="/pax/take-q/"]') });
  await audience.selectOption('admin');
  await expect(admin).toBeVisible();
  await expect(pax).toBeHidden();
  await audience.selectOption('PAX');
  await expect(admin).toBeHidden();
  await expect(pax).toBeVisible();
  await page.locator('#search').fill('calendar');
  for (const role of ['admin', 'PAX']) {
    await audience.selectOption(role);
    await expect(page.locator('#search')).toHaveValue('calendar');
    const results = page.locator('#articles article:visible');
    expect(await results.count()).toBeGreaterThan(0);
    for (const value of await results.evaluateAll(nodes => nodes.map(n => n.getAttribute('data-audience')))) {
      expect(value === 'PAX').toBe(role === 'PAX');
    }
  }
});

test('visitor attendance is listed under Backblasts', async ({ page }) => {
  const article = page.locator('#articles article').filter({ has: page.locator('a[href$="/pax/visiting-pax-attendance/"]') });
  await page.getByRole('button', { name: 'Backblasts', exact: true }).click();
  await expect(article).toBeVisible();
  await page.getByRole('button', { name: 'F3 websites', exact: true }).click();
  await expect(article).toBeHidden();
});

test('temporary notices activate and expire without a rebuild; guide remains searchable', async ({ page }) => {
  if (!noticeFixture) { await expect(page.locator('#notices')).toBeHidden(); return; }
  const selectedNotice = page.locator(`[data-notice-id="${noticeFixture.id}"]`);
  await page.clock.install({ time: new Date(Date.parse(noticeFixture.startsAt) - 1000) });
  await page.goto('./');
  await expect(selectedNotice).toBeHidden();
  await page.clock.runFor(1000);
  await expect(selectedNotice).toBeVisible();
  await selectedNotice.locator('a').click();
  const articleLink = page.locator(`#articles a[data-reader-link][href$="/${noticeFixture.article}/"]`);
  const articleTitle = await articleLink.innerText();
  await expect(page.locator('#reader-title')).toHaveText(articleTitle);
  await page.keyboard.press('Escape');
  await page.clock.fastForward(Date.parse(noticeFixture.expiresAt) - Date.parse(noticeFixture.startsAt));
  await expect(selectedNotice).toBeHidden();
  await page.locator('#search').fill(articleTitle);
  await expect(page.locator(`#articles article:visible a[data-reader-link][href$="/${noticeFixture.article}/"]`)).toBeVisible();
});

test('notice is compact on a phone and does not overflow', async ({ page }) => {
  if (!noticeFixture) { await expect(page.locator('#notices')).toBeHidden(); return; }
  const selectedNotice = page.locator(`[data-notice-id="${noticeFixture.id}"]`);
  await page.clock.install({ time: new Date(Date.parse(noticeFixture.startsAt) + 1000) });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await expect(selectedNotice).toBeVisible();
  const box = await selectedNotice.boundingBox();
  const header = await page.locator('body > header').boundingBox();
  const hero = await page.locator('.hero').boundingBox();
  expect(box!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
  expect(box!.y + box!.height).toBeLessThanOrEqual(hero!.y);
  expect(box!.height).toBeLessThan(100);
  expect(box!.x + box!.width).toBeLessThanOrEqual(390);
  await expect(selectedNotice.locator('.notice-detail')).toBeHidden();
});
