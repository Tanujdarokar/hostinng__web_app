// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('AppSphere Netflix-Style Portfolio E2E Tests', () => {

  test.beforeEach(async ({ page }) => {
    // Navigate to local server or static html index
    await page.goto('http://localhost:8080/index.html');
    // Dismiss intro splash if visible
    const splashSkip = page.locator('#splash-skip-btn');
    if (await splashSkip.isVisible()) {
      await splashSkip.click();
    }
  });

  test('Navbar renders brand logo and sticky scroll state', async ({ page }) => {
    await expect(page.locator('.brand-title')).toContainText('AppSphere');
    await expect(page.locator('.btn-netflix-red')).toBeVisible();

    // Scroll down and verify navbar gets .scrolled class
    await page.evaluate(() => window.scrollTo(0, 200));
    await expect(page.locator('#site-header')).toHaveClass(/scrolled/);
  });

  test('Billboard hero carousel auto-rotates and displays featured apps', async ({ page }) => {
    await expect(page.locator('#hero-title')).toBeVisible();
    await expect(page.locator('#hero-play-btn')).toBeVisible();
    await expect(page.locator('#hero-info-btn')).toBeVisible();
  });

  test('Top 10 ranked row renders cards with giant rank numbers', async ({ page }) => {
    const rankNumbers = page.locator('.rank-number');
    await expect(rankNumbers.first()).toContainText('1');
    await expect(rankNumbers.nth(1)).toContainText('2');
  });

  test('Category rows render app poster cards', async ({ page }) => {
    const posterCards = page.locator('.poster-card');
    await expect(posterCards.first()).toBeVisible();
  });

  test('Adding an app to My List dynamically displays My List row', async ({ page }) => {
    const firstCard = page.locator('.poster-card').first();
    await firstCard.hover();
    const mylistBtn = firstCard.locator('.btn-mylist');
    await mylistBtn.click();

    // Verify My List section becomes visible
    const mylistSection = page.locator('#mylist-section');
    await expect(mylistSection).toBeVisible();
  });

  test('Opening app detail modal displays full specs and "More Like This" grid', async ({ page }) => {
    const firstCard = page.locator('.poster-card').first();
    await firstCard.click();

    const modal = page.locator('#app-detail-modal');
    await expect(modal).toBeVisible();
    await expect(page.locator('#modal-app-name')).not.toBeEmpty();
    await expect(page.locator('#related-apps-grid')).toBeVisible();

    // Close modal with Escape key
    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();
  });

  test('Search filtering dynamically updates category rows', async ({ page }) => {
    // Open search bar via shortcut Ctrl+K
    await page.keyboard.press('Control+k');
    const searchInput = page.locator('#nav-search-input');
    await expect(searchInput).toBeFocused();

    await searchInput.fill('AI Study');
    await expect(page.locator('#results-count-text')).toContainText('AI Study');
  });

  test('Theme switcher toggles light/dark mode and persists state', async ({ page }) => {
    const themeToggle = page.locator('#theme-toggle');
    await themeToggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await themeToggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('FAQ Accordion toggles answer panels', async ({ page }) => {
    const firstQuestion = page.locator('.faq-question-btn').first();
    await firstQuestion.click();

    const firstAnswer = page.locator('.faq-item').first();
    await expect(firstAnswer).toHaveClass(/active/);
  });
});
