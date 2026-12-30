import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
const noticeFixture = JSON.parse(readFileSync(new URL('../src/data/notices.json', import.meta.url), 'utf8')).find((notice: { status: string }) => notice.status === 'active');

test.beforeEach(async ({ page }) => { await page.goto('./'); });

test('related articles stay in the reader and Escape restores results', async ({ page }) => {
  const handbook = page.locator('[data-reader-link][href$="/pax/slackbot-guide/"]');
  await handbook.click();
  await page.getByRole('link', { name: 'Calendar views and filters', exact: true }).click();
  await expect(page.locator('#reader-title')).toHaveText('Save Slack calendar filters and find nearby workouts');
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
  await expect(page.locator('#articles article:visible')).toHaveCount(3);
  await expect(page.locator('[data-reader-link][href$="/pax/password-vault/"]')).toBeVisible();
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
  await expect(page.locator('#articles article:visible')).toHaveCount(3);
  await expect(page.locator('[data-reader-link][href$="/pax/password-vault/"]')).toBeVisible();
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

test('home and standalone guides load the F3 font and red header action', async ({ page }) => {
  for (const url of ['./', './admin/edit-recurring-event/']) {
    if (url !== './') await page.goto(url);
    const heading = page.locator('h1').first();
    const fonts = await heading.evaluate(async el => {
      const style = getComputedStyle(el);
      const faces = await document.fonts.load(style.fontWeight + ' 16px ' + style.fontFamily, 'Help');
      return faces.map(face => face.family);
    });
    expect(fonts).toContain('Montserrat Variable');
    await expect(page.locator('header .whats-new')).toHaveCSS('background-color', 'rgb(200, 16, 46)');
  }
});

test('standalone articles share the homepage brand and selected theme', async ({ page }) => {
  await page.getByLabel('Color theme').selectOption('dark');
  const brand = page.getByRole('link', { name: 'F3 Tech Help home' });
  const homeFont = await brand.evaluate(el => getComputedStyle(el).fontFamily);
  await page.locator('[data-reader-link][href$="/pax/slackbot-guide/"]').click();
  const articleUrl = await page.locator('#reader-new-tab').getAttribute('href');
  await page.goto(articleUrl!);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('link', { name: 'F3 Tech Help home' })).toBeVisible();
  expect(await page.getByRole('link', { name: 'F3 Tech Help home' }).evaluate(el => getComputedStyle(el).fontFamily)).toBe(homeFont);
  await page.getByLabel('Color theme').first().selectOption('light');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('link', { name: 'F3 Tech Help home' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('#search')).toBeVisible();
});

test('copy article link follows reader navigation and reports clipboard failures', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text: string) => { (window as any).copiedArticle = text; } } });
  });
  await page.reload();
  await page.locator('[data-reader-link][href$="/pax/slackbot-guide/"]').click();
  await page.getByRole('button', { name: 'Copy link to article', exact: true }).click();
  expect(await page.evaluate(() => (window as any).copiedArticle)).toBe(new URL('/pax/slackbot-guide/', page.url()).href);
  await expect(page.locator('#reader-copy-status')).toHaveText('Link copied');
  await page.getByRole('link', { name: 'Calendar views and filters', exact: true }).click();
  await expect(page.locator('#reader-copy-status')).toBeEmpty();
  await page.getByRole('button', { name: 'Copy link to article', exact: true }).click();
  expect(await page.evaluate(() => (window as any).copiedArticle)).toBe(new URL('/pax/calendar-views/', page.url()).href);
  await page.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { value: undefined }); });
  await page.getByRole('button', { name: 'Copy link to article', exact: true }).click();
  await expect(page.getByLabel('Article link to copy')).toBeVisible();
  await expect(page.getByLabel('Article link to copy')).toHaveValue(new URL('/pax/calendar-views/', page.url()).href);
});

test('common words alone prompt for a topic without highlighting unrelated articles', async ({ page }) => {
  const search = page.locator('#search');
  await search.fill('what can I do');
  await expect(page.locator('#articles article:visible')).toHaveCount(0);
  await expect(page.getByRole('status').filter({ hasText: /add a topic/i })).toBeVisible();
  await expect(page.locator('.search-match mark')).toHaveCount(0);
  await search.fill('what can I do about backblasts');
  await expect(page.locator('.search-match mark').first()).toHaveText(/^backblasts?$/i);
  await page.locator('#clear').click();
  await expect(page.locator('#heading')).toHaveText('All articles');
});

test('search rejects mid-word fragments and highlights short F3 terms as words', async ({ page }) => {
  const search = page.locator('#search');
  await search.fill('ackblast');
  await expect(page.locator('#articles article:visible')).toHaveCount(0);
  for (const term of ['Q', 'AO']) {
    await search.fill(term);
    const marks = await page.locator('.search-match mark').allTextContents();
    expect(marks.length).toBeGreaterThan(0);
    expect(marks.every(mark => new RegExp('^' + term + 's?$', 'i').test(mark))).toBe(true);
  }
});

test('What can I do suggests the permissions section without hijacking other searches', async ({ page }) => {
  const search = page.locator('#search');
  const suggestion = page.locator('#permissions-suggestion a');
  await search.fill('What can I do?');
  await expect(suggestion).toBeVisible();
  await suggestion.click();
  await expect(page.locator('.reader-article:visible #slackbot-permissions')).toBeInViewport();
  const table = page.locator('.reader-article:visible table');
  await expect(table.locator('th')).toHaveText(['Task', 'PAX', 'Site Q', 'Regional Admin']);
  await expect(table.locator('tbody tr')).toHaveCount(11);
  await expect(table.getByRole('link')).toHaveCount(11);
  await page.keyboard.press('Escape');
  await expect(suggestion).toBeFocused();
  await search.fill('what can I do about backblasts');
  await expect(suggestion).toBeHidden();
  await expect(page.locator('#articles article:visible').first()).toContainText('Submit a backblast');
  await search.fill('how do I');
  await expect(suggestion).toBeHidden();
  await expect(page.locator('#search-hint')).toBeVisible();
});

test('all three permission columns fit on a phone in both article views', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#search').fill('AOQ');
  await page.locator('[data-reader-link][href="/pax/roles-and-permissions/"]').click();
  for (const selector of ['.reader-article:visible', '.sl-markdown-content']) {
    const table = page.locator(selector + ' .role-comparison table');
    await expect(table).toBeVisible();
    expect(await table.evaluate(el => el.scrollWidth <= el.clientWidth && el.getBoundingClientRect().right <= innerWidth)).toBe(true);
    if (selector.startsWith('.reader')) await page.goto('/pax/roles-and-permissions/');
  }
});

test('Permissions highlights the role comparison and keeps it discoverable outside filters', async ({ page }) => {
  await page.locator('#search').fill('Permissions');
  const first = page.locator('#articles article:visible').first().locator('.search-section');
  await expect(first).toHaveAttribute('href', /pax\/roles-and-permissions\/#slackbot-permissions$/);
  await expect(first.locator('mark')).toHaveText('permissions');
  const suggestion = page.locator('#permissions-suggestion');
  await expect(suggestion).toBeHidden();
  await page.locator('#app-select').selectOption('map');
  await expect(suggestion).toBeVisible();
  await expect(page.locator('#articles article:visible [href*="/pax/roles-and-permissions/"]')).toHaveCount(0);
  await page.locator('#app-select').selectOption('');
  await page.locator('#audience').selectOption('PAX');
  await expect(suggestion).toBeHidden();
  await page.locator('#audience').selectOption('admin');
  await expect(suggestion).toBeVisible();
  await page.locator('#clear').click();
  await expect(suggestion).toBeHidden();
});

test('annual review preview is direct-link only and keeps the public guide', async ({ page }) => {
  const preview = '/preview/annual-review/';
  await expect(page.locator('[href*="/preview/"], [data-href*="/preview/"]')).toHaveCount(0);
  await page.locator('#search').fill('annual review');
  await expect(page.locator('[data-reader-link][href="/admin/annual-review/"]')).toBeVisible();
  await expect(page.locator('[href*="/preview/"]')).toHaveCount(0);
  await page.goto(preview);
  await expect(page.locator('h1')).toHaveText('Complete your region’s annual F3 Map review');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('[data-pagefind-body]')).toHaveCount(0);
  await expect(page.locator('nav a[href*="/preview/"]')).toHaveCount(0);
  expect(readFileSync('dist/sitemap-0.xml', 'utf8')).not.toContain(preview);
  await page.goto('/admin/annual-review/');
  await expect(page.locator('h1')).toHaveText('Review your region’s workout listings each year');
});

test('broad searches lead to the handbook without overriding specific tasks or filters', async ({ page }) => {
  const search = page.locator('#search');
  const first = page.locator('#articles article:visible h3 a').first();
  for (const query of ['password', 'Passwords', '  PASSWORD   vault! ']) {
    await search.fill(query);
    await expect(first).toHaveAttribute('href', '/pax/password-vault/');
  }
  await search.fill('forgot master password');
  await expect(first).toHaveAttribute('href', '/troubleshooting/password-vault/');
  await search.fill('two-step login');
  await expect(first).toHaveAttribute('href', '/pax/password-vault-two-step-login/');
  await search.fill('password');
  await page.locator('#audience').selectOption('admin');
  await expect(first).toHaveAttribute('href', '/admin/password-vault/');
  await expect(page.locator('[data-reader-link][href="/pax/password-vault/"]')).toBeHidden();
});

test('Slack searches distinguish handbooks from specific tasks', async ({ page }) => {
  const search = page.locator('#search');
  const first = page.locator('#articles article:visible h3 a').first();
  for (const [query, href] of [
    ['Slack', '/pax/slackbot-guide/'],
    ['Slackbot', '/pax/slackbot-guide/'],
    ['Slackbot settings', '/admin/slackbot-guide/'],
    ['admin slackbot', '/admin/slackbot-guide/'],
    ['Slack commands', '/pax/open-tools/'],
    ['/fng', '/pax/fng-follow-up/'],
    ['battle buddy', '/pax/fng-follow-up/'],
    ['FNG welcome email', '/admin/fng-welcome-email/'],
  ]) {
    await search.fill(query);
    await expect(first).toHaveAttribute('href', href);
  }
  await search.fill('Slackbot');
  await page.locator('#audience').selectOption('admin');
  await expect(first).toHaveAttribute('href', '/admin/slackbot-guide/');
});

for (const action of ['create', 'edit']) {
  test(`switch recurring event screenshots: ${action}`, async ({ page }) => {
    const path = `/admin/${action}-recurring-event/`;
    await page.locator(`#articles a[href="${path}"]`).click();
    for (const selector of ['.reader-article:visible', '.sl-markdown-content']) {
      if (selector === '.sl-markdown-content') await page.goto(path);
      const article = page.locator(selector);
      for (const device of ['Mobile', 'Desktop']) {
        const tabs = article.getByRole('tab', { name: device, exact: true });
        await expect(tabs).toHaveCount(action === 'create' ? 1 : 2);
        for (const tab of await tabs.all()) await tab.click();
        const images = article.locator('[role="tabpanel"]:visible img');
        await expect(images).toHaveCount(action === 'create' ? 2 : 4);
        for (const image of await images.all()) {
          await expect(image).toHaveAttribute('src', new RegExp(device.toLowerCase() + '\\.png$'));
        }
      }
    }
  });
}

test('release links follow the archive order and keep dated reader links', async ({ page }) => {
  await page.goto('/releases/');
  const links = page.locator('.releases h2 a');
  const dates = await page.locator('.releases time').evaluateAll(nodes => nodes.map(n => n.getAttribute('datetime')!));
  expect(dates).toEqual([...dates].sort().reverse());
  expect(dates).toEqual(expect.arrayContaining(['2026-12-29', '2026-12-25', '2026-12-24', '2026-12-21']));
  const latest = await links.first().getAttribute('href');
  const previous = await links.nth(1).getAttribute('href');
  await expect(page.locator('header .whats-new')).toHaveAttribute('href', latest!);
  await page.goto('/whats-new/');
  await expect(page).toHaveURL(new URL(latest!, page.url()).href);
  await expect(page.locator('.release-nav')).toContainText('Latest release');
  await expect(page.locator('.release-nav')).not.toContainText('Next release');
  await page.goto('/');
  const trigger = page.locator('header .whats-new');
  await trigger.click();
  await expect(page.locator('#reader-new-tab')).toHaveAttribute('href', new URL(latest!, page.url()).href);
  const nav = page.locator('#reader .release-nav:visible');
  await nav.getByText('Previous release', { exact: false }).click();
  await expect(page.locator('#reader-new-tab')).toHaveAttribute('href', new URL(previous!, page.url()).href);
  await nav.getByText('Next release', { exact: false }).click();
  await expect(page.locator('#reader-new-tab')).toHaveAttribute('href', new URL(latest!, page.url()).href);
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await trigger.click();
  await nav.getByText('All releases').click();
  await expect(page).toHaveURL(/\/releases\/$/);
});

test('release search is chronological, while task searches favor guides', async ({ page }) => {
  const first = page.locator('#articles article:visible h3 a').first();
  for (const query of ["What's new?", 'What’s New?', 'whats new']) {
    await page.fill('#search', query);
    const results = page.locator('#articles article:visible');
    const dates = await results.evaluateAll(nodes => nodes.map(n => n.dataset.release).filter(Boolean));
    expect(dates.length).toBeGreaterThanOrEqual(4);
    expect(dates).toEqual([...dates].sort().reverse());
    await expect(first).toHaveAttribute('href', /whats-new-/);
  }
  await page.fill('#search', 'Beatdown Breakdown');
  await expect(first).toHaveAttribute('href', '/pax/beatdown-breakdown/');
});

test('phone release navigation and screenshot tabs fit both article views', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  for (const path of ['/', '/releases/', '/pax/whats-new-2026-12-21/', '/pax/whats-new-2026-12-24/']) {
    await page.goto(path);
    await expect(page.locator('header .whats-new')).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    if (!path.startsWith('/pax/')) continue;
    for (const reader of [false, true]) {
      if (reader) {
        await page.goto('/');
        await page.locator(`[data-reader-link][href="${path}"]`).click();
      }
      const article = page.locator(reader ? '.reader-article:visible' : '.sl-markdown-content');
      for (const name of ['Mobile', 'Desktop']) {
        await article.getByRole('tab', { name }).click();
        await expect(article.locator('img:visible')).toHaveAttribute('src', new RegExp(name.toLowerCase() + '\\.png$'));
      }
    }
  }
});
