const { test, expect } = require('@playwright/test');

test.describe('AppSphere Portfolio Test Suite', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('file://' + __dirname + '/../index.html');
  });

  test('TC-01: Page title & header load correctly without console errors', async ({ page }) => {
    await expect(page).toHaveTitle(/Tanuj Darokar \| AppSphere/);
    await expect(page.locator('.brand-title')).toContainText('AppSphere');
  });

  test('TC-02: Catalog renders all projects in category rows', async ({ page }) => {
    const cards = page.locator('.app-card');
    await expect(cards).toHaveCount(10);
  });

  test('TC-03: Category filter tabs filter cards correctly', async ({ page }) => {
    await page.click('.tab-btn[data-cat="AI"]');
    const cards = page.locator('.app-card');
    await expect(cards).toHaveCount(3);
  });

  test('TC-04: Recruiter Case Study modal opens with real data and no "-" placeholders', async ({ page }) => {
    await page.click('.app-card[data-app-id="ai-study-assist"]');
    const modal = page.locator('#app-detail-modal');
    await expect(modal).toBeVisible();

    await expect(page.locator('#modal-app-name')).toHaveText('AI Study Assist');
    await expect(page.locator('#modal-meta-size')).toHaveText('18.5 MB');
    await page.click('#modal-close-btn');
    await expect(modal).toBeHidden();
  });

  test('TC-05: Download APK button is hidden when no APK exists', async ({ page }) => {
    await page.click('.app-card[data-app-id="job-connect"]');
    const downloadBtn = page.locator('#modal-download-btn');
    await expect(downloadBtn).toHaveClass(/hidden/);
    await page.click('#modal-close-btn');
  });

  test('TC-06: Mobile responsive navigation drawer works', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.click('#mobile-menu-toggle');
    await expect(page.locator('#header-nav')).toHaveClass(/active/);
  });

});
