/**
 * Common test helpers and utilities
 */

/**
 * Wait for page to be fully loaded with a more reliable strategy
 * @param {import('@playwright/test').Page} page
 * @param {number} timeout - Timeout in milliseconds (default: 30000)
 */
export async function waitForPageLoad(page, timeout = 30000) {
  // Wait for DOM to be ready first
  await page.waitForLoadState('domcontentloaded', { timeout });
  
  // Wait for load state with timeout
  try {
    await page.waitForLoadState('load', { timeout: Math.min(timeout, 10000) });
  } catch (e) {
    // If load times out, continue anyway
  }
  
  // Wait a bit for any initial JavaScript to execute
  await page.waitForTimeout(1000);
}

/**
 * Wait for page navigation with better timeout handling
 * @param {import('@playwright/test').Page} page
 * @param {string} url - URL pattern to wait for
 * @param {number} timeout - Timeout in milliseconds (default: 30000)
 */
export async function waitForPageNavigation(page, url, timeout = 30000) {
  await page.waitForURL(new RegExp(url), { timeout });
  await waitForPageLoad(page, timeout);
}

/**
 * Take a screenshot with a descriptive name
 * @param {import('@playwright/test').Page} page
 * @param {string} name
 */
export async function takeScreenshot(page, name) {
  await page.screenshot({ path: `test-results/screenshots/${name}.png`, fullPage: true });
}

/**
 * Check if element is visible
 * @param {import('@playwright/test').Locator} locator
 * @returns {Promise<boolean>}
 */
export async function isElementVisible(locator) {
  try {
    await locator.waitFor({ state: 'visible', timeout: 2000 });
    return true;
  } catch {
    return false;
  }
}

/**
 * Fill form field safely (only if it exists)
 * @param {import('@playwright/test').Page} page
 * @param {string} selector
 * @param {string} value
 */
export async function fillFieldSafely(page, selector, value) {
  const field = page.locator(selector).first();
  if (await field.count() > 0) {
    await field.fill(value);
  }
}

