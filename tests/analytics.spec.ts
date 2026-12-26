import { expect, test, type Page } from '@playwright/test';

const site = 'https://help.f3nation.com';
const testId = 'GTM-TEST123';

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
    const html = (await response.text()).replace(/data-gtm-id(?:="[^"]*")?/, `data-gtm-id="${id}"`);
    await route.fulfill({ response, body: html });
  });
  return tags;
}

test.afterEach(async ({ page }) => {
  await page.unrouteAll({ behavior: 'wait' });
});

function events(page: Page) {
  return page.evaluate(() => (window as any).dataLayer ?? []);
}

test('direct views use clean article paths and suppress referrers', async ({ page }) => {
  const tags = await simulate(page);
  for (const path of ['/pax/preblast/', '/pax/calendar-views/']) {
    await page.goto(site + path + '?q=private#section', { referer: site + '/?search=private' });
    expect(await events(page)).toEqual([
      { event: 'gtm.js', 'gtm.start': expect.any(Number), page_location: site + path, page_referrer: '' },
      { event: 'help_page_view', page_location: site + path, page_referrer: '' },
    ]);
  }
  expect(tags).toEqual(Array(2).fill('https://www.googletagmanager.com/gtm.js?id=' + testId));
});

test('blocked GTM does not break search or reader navigation', async ({ page }) => {
  const tags = await simulate(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(site);
  await page.locator('#search').fill('slackbot');
  await page.locator('[data-reader-link][href="/pax/slackbot-guide/"]').click();
  await page.getByRole('link', { name: 'Calendar views and filters', exact: true }).click();
  await expect(page.locator('#reader-title')).toHaveText('Save Slack calendar filters and find nearby workouts');
  expect((await events(page)).slice(1)).toEqual(['/', '/pax/slackbot-guide/', '/pax/calendar-views/']
    .map(path => ({ event: 'help_page_view', page_location: site + path, page_referrer: '' })));
  expect(tags).toHaveLength(1);
});

for (const [url, id] of [
  [site + '/preview/annual-review/', testId], ['https://preview.example.org/', testId],
  ['http://127.0.0.1:8961/pax/preblast/', testId], [site + '/', ''], [site + '/', 'GTM-X&extra'],
]) {
  test(`no GTM on ${url} with ID '${id}'`, async ({ page }) => {
    const tags = await simulate(page, id);
    await page.goto(url);
    expect(await events(page)).toEqual([]);
    expect(tags).toEqual([]);
  });
}
