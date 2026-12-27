import { expect, test, type Page } from '@playwright/test';

const site = 'https://help.f3nation.com';
const testId = 'G-TEST123456';

// Serve the built site under simulated origins. Never contact production or Google.
async function simulate(page: Page, id = testId) {
  const tags: string[] = [];
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.hostname === 'www.googletagmanager.com') {
      tags.push(url.href);
      return route.abort();
    }
    if (!['help.f3nation.com', 'preview.example.org', '127.0.0.1'].includes(url.hostname)) {
      return route.abort();
    }
    if (!['document', 'script', 'stylesheet'].includes(route.request().resourceType())) return route.abort();
    const response = await page.request.get('http://127.0.0.1:8961' + url.pathname);
    if (route.request().resourceType() !== 'document') return route.fulfill({ response });
    const html = (await response.text()).replace(/data-ga-id(?:="[^"]*")?/, `data-ga-id="${id}"`);
    await route.fulfill({ response, body: html });
  });
  return tags;
}

test.afterEach(async ({ page }) => {
  await page.unrouteAll({ behavior: 'wait' });
});

function events(page: Page) {
  return page.evaluate(() => {
    const frame = document.querySelector<HTMLIFrameElement>('iframe[data-analytics]');
    const layer = (frame?.contentWindow as Window & { dataLayer?: IArguments[] } | null)?.dataLayer;
    return layer?.map(args => Array.from(args)) ?? [];
  });
}

test('direct views use clean article paths and suppress referrers', async ({ page }) => {
  const tags = await simulate(page);
  for (const path of ['/pax/preblast/', '/pax/calendar-views/']) {
    await page.goto(site + path + '?q=private#section', { referer: site + '/?search=private' });
    const frame = page.frame({ url: site + '/analytics.html' });
    expect(frame).not.toBeNull();
    expect(await frame!.evaluate(() => document.referrer)).toBe('');
    const defaults = {
      send_page_view: false, page_location: site + path, page_referrer: '',
      allow_google_signals: false, allow_ad_personalization_signals: false,
    };
    expect(await events(page)).toEqual([
      ['set', defaults],
      ['js', expect.any(Date)],
      ['config', testId, defaults],
      ['event', 'page_view', { page_location: site + path, page_referrer: '' }],
    ]);
  }
  expect(tags).toEqual(Array(2).fill('https://www.googletagmanager.com/gtag/js?id=' + testId));
});

test('direct index.html links count under the article path', async ({ page }) => {
  await simulate(page);
  await page.goto(site + '/pax/preblast/index.html');
  expect((await events(page)).slice(3)).toEqual([
    ['event', 'page_view', { page_location: site + '/pax/preblast/', page_referrer: '' }],
  ]);
});

test('blocked GA4 does not break search or reader navigation', async ({ page }) => {
  const tags = await simulate(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(site);
  await page.locator('#search').fill('slackbot');
  await page.locator('[data-reader-link][href="/pax/slackbot-guide/"]').click();
  await page.getByRole('link', { name: 'Calendar views and filters', exact: true }).click();
  await expect(page.locator('#reader-title')).toHaveText('Save Slack calendar filters and find nearby workouts');
  expect((await events(page)).slice(3)).toEqual(['/', '/pax/slackbot-guide/', '/pax/calendar-views/']
    .map(path => ['event', 'page_view', { page_location: site + path, page_referrer: '' }]));
  expect(tags).toHaveLength(1);
});

for (const [url, id] of [
  [site + '/', 'GTM-TEST123'],
  [site + '/preview/annual-review/', testId], ['https://preview.example.org/', testId],
  ['http://127.0.0.1:8961/pax/preblast/', testId], [site + '/', ''], [site + '/', 'G-X&extra'],
]) {
  test(`no GA4 on ${url} with ID '${id}'`, async ({ page }) => {
    const tags = await simulate(page, id);
    await page.goto(url);
    expect(await events(page)).toEqual([]);
    expect(tags).toEqual([]);
    await expect(page.locator('iframe[data-analytics]')).toHaveCount(0);
  });
}
