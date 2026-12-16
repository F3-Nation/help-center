import { test, expect } from '@playwright/test';

for (const query of ['take myself off q', 'save and send later', 'send a day before the event']) {
 test(`article search previews the matching action: ${query}`, async ({ page }) => {
  await page.goto('/pax/preblast/');
  await page.locator('button[data-open-modal]').click();
  await page.locator('#starlight__search .pagefind-ui__search-input').fill(query);
  const excerpts = page.locator('.pagefind-ui__result-excerpt');
  await expect(excerpts.first()).toBeVisible();
  await expect.poll(async () => (await excerpts.allTextContents()).some(t => t.toLowerCase().includes(query))).toBe(true);
  if(query === 'take myself off q') {
   await expect(page.locator('.pagefind-ui__result-nested').filter({hasText:'Start with the right workout'})).toHaveCount(0);
  }
 });
}
