/**
 * axe-core Accessibility Test Script for AppSphere
 */
const { chromium } = require('playwright');
const AxeBuilder = require('@axe-core/playwright').default;

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log('Navigating to AppSphere for Accessibility Scan...');
  await page.goto('http://localhost:8080/index.html');

  // Skip splash if present
  const skipBtn = page.locator('#splash-skip-btn');
  if (await skipBtn.isVisible()) {
    await skipBtn.click();
  }

  try {
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    console.log(`Accessibility Scan Complete: ${results.violations.length} violations found.`);

    if (results.violations.length > 0) {
      console.error('Accessibility Violations:', JSON.stringify(results.violations, null, 2));
      process.exit(1);
    } else {
      console.log('✅ 100% WCAG AA Accessibility Check Passed!');
      process.exit(0);
    }
  } catch (error) {
    console.error('Error running accessibility test:', error);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
