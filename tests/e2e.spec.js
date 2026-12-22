// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('AppSphere Developer Portfolio E2E Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:8080/index.html');
  });

  test('Navbar renders brand logo and navigation links', async ({ page }) => {
    await expect(page.locator('.brand-name')).toContainText('AppSphere');
    await expect(page.locator('#site-header')).toBeVisible();
    await expect(page.locator('.nav-links')).toBeVisible();
  });

  test('Hero section renders headline and CTA buttons', async ({ page }) => {
    await expect(page.locator('.hero-headline')).toBeVisible();
    await expect(page.locator('.hero-buttons')).toBeVisible();
  });

  test('Horizontal project rows render project cards', async ({ page }) => {
    const projectCards = page.locator('.project-card');
    await expect(projectCards.first()).toBeVisible();
  });

  test('Category filter tabs update active selection', async ({ page }) => {
    const aiTab = page.locator('.tab-pill[data-category="AI"]');
    await aiTab.click();
    await expect(aiTab).toHaveClass(/active/);
  });

  test('Opening project preview modal displays details and closes on Escape', async ({ page }) => {
    const firstCard = page.locator('.project-card').first();
    await firstCard.click();

    const modal = page.locator('#app-detail-modal');
    await expect(modal).toBeVisible();
    await expect(page.locator('#modal-app-title')).not.toBeEmpty();

    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();
  });

  test('Live search filtering updates project view', async ({ page }) => {
    const searchInput = page.locator('#app-search-input');
    await searchInput.fill('Talent');
    await expect(page.locator('.project-card').first()).toBeVisible();
  });

  test('Tech stack bento grid section renders skills', async ({ page }) => {
    const skillsSection = page.locator('#skills-section');
    await expect(skillsSection).toBeVisible();
    await expect(page.locator('.bento-card').first()).toBeVisible();
  });

  test('About panel renders bio and social links', async ({ page }) => {
    const aboutSection = page.locator('#about-section');
    await expect(aboutSection).toBeVisible();
    await expect(page.locator('a[href="mailto:tanujdarokar@gmail.com"]')).toBeVisible();
  });
});
