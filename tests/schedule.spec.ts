import { test, expect } from '@playwright/test';

for (const width of [390, 1280]) {
  test(`schedule builder and exported HTML at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const requests: string[] = [];
    await page.route('https://api.f3nation.com/**', async route => {
      const url = new URL(route.request().url());
      requests.push(url.href);
      expect(route.request().headers().authorization).toBeUndefined();
      expect(url.searchParams.has('userId')).toBe(false);
      if (url.pathname === '/v1/org') {
        const orgs = [{ id: 36533, name: 'Wichita' }, { id: 42, name: 'Example' }];
        return route.fulfill({ json: { orgs, total: 2 } });
      }
      const event = { startDate: '2026-12-22', startTime: '0530', orgName: 'Example Park',
        name: 'Run', eventTypes: [{ name: 'Run' }], plannedQs: 'Sample', hasPreblast: true };
      await route.fulfill({ json: { events: [
        { ...event, name: 'Hill repeats', seriesException: 'closed' },
        { ...event, seriesException: 'different-time' }, { ...event, plannedQs: null },
      ] } });
    });
    if (width === 390) {
      await page.goto('/');
      expect(requests).toEqual([]);
      await page.locator('#search').fill('schedule widget');
      await page.locator('[data-reader-link][href$="/admin/schedule-widget/"]').click();
    } else await page.goto('/admin/schedule-widget/');
    const preview = page.frameLocator('iframe[title="Schedule preview"]').locator('body');
    await expect(preview).toContainText('Hill repeats');
    await page.getByLabel('Select region').selectOption('42');
    await page.getByLabel('Schedule title').fill('Example </script> & Co');
    await page.getByLabel('Hide closed workouts').check();
    await expect(preview).toContainText('Example </script> & Co');
    await expect(preview).not.toContainText('Hill repeats');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('button', { name: 'Copy embed code' }).click();
    const html = await page.getByLabel('Embed HTML').inputValue();
    expect(html).not.toMatch(/authorization|bearer|localhost|127\.0\.0\.1/i);
    requests.length = 0;
    await page.setContent(html);
    for (const label of ['Time changed', 'Q open', 'Sample', 'Preblast', '5:30 AM'])
      await expect(page.locator('body')).toContainText(label);
    expect(requests).toHaveLength(1);
    expect(new URL(requests[0]).searchParams.get('regionOrgId')).toBe('42');
  });
}

test('builder handles unavailable data, rejects unsafe links and supports manual copy', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await page.route('https://api.f3nation.com/**', route => route.fulfill({ status: 503 }));
  await page.goto('/admin/schedule-widget/');
  await expect(page.getByText(/Only the Wichita example/)).toBeVisible();
  const preview = page.frameLocator('iframe[title="Schedule preview"]').locator('body');
  await expect(preview).toContainText('Could not load workouts');
  const copy = page.getByRole('button', { name: 'Copy embed code' });
  await page.getByLabel('Website (optional)').fill('javascript:alert(1)');
  await expect(copy).toBeDisabled();
  await expect(page.getByLabel('Embed HTML')).toHaveValue('');
  await page.route('**/calendar-home-schedule?*', route => route.fulfill({ json: { events: [] } }));
  await page.getByLabel('Website (optional)').fill('https://example.org/');
  await expect(preview).toContainText('No upcoming workouts');
  await copy.click();
  await expect(page.getByLabel('Embed HTML')).toBeFocused();
  await expect(page.getByLabel('Embed HTML')).toHaveValue(/https:\/\/example.org\//);
});
