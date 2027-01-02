import { test, expect } from '@playwright/test';

test('app filtering combines with role, survives search, and resets', async ({ page }) => {
  await page.goto('./');
  const app = page.getByRole('combobox', { name: 'Filter articles by app', exact: true });
  await app.selectOption('api');
  await expect(page.locator('#articles article:visible')).toHaveCount(2);
  await page.locator('#search').fill('attendance');
  await expect(page.locator('#articles article:visible').first()).toHaveAttribute('data-apps', /api/);
  await page.locator('#audience').selectOption('PAX');
  await expect(page.locator('#articles article:visible [data-reader-link]')).toHaveText(['Custom dashboards and challenge trackers']);
  await page.locator('#search').fill('technical checklist');
  await expect(page.locator('#empty')).toBeVisible();
  await page.getByRole('button', { name: 'Clear all filters' }).click();
  await expect(app).toHaveValue('');
  await expect(page.locator('#articles article:visible')).not.toHaveCount(0);
});

for (const width of [390, 1280]) {
  test(`cards stay uncluttered and multi-app badges appear in reader and standalone at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    const link = page.locator('[data-reader-link][href$="/pax/emergency-info-two-ways/"]');
    const card = link.locator('xpath=ancestor::article');
    await expect(card.locator('.app-badges, .permission-pill')).toHaveCount(0);
    await link.click();
    const badges = page.locator('.reader-article:visible .app-badges');
    await expect(badges).toContainText('Slackbot');
    await expect(badges).toContainText('F3 Me');
    await page.goto('./pax/emergency-info-two-ways/');
    await expect(page.locator('.app-badges')).toContainText('F3 Me');
    await expect(page.locator('.app-badges')).toContainText('Slackbot');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
