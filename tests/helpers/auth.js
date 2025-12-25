/**
 * Authentication helper functions for Playwright tests
 */

/**
 * Login with provided credentials
 * @param {import('@playwright/test').Page} page
 * @param {Object} credentials - { username, password, propertyId }
 * @returns {Promise<boolean>} - Returns true if login successful
 */
export async function login(page, credentials) {
  const { username, password, propertyId } = credentials;
  
  // Navigate to sign-in page
  await page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(500); // Small delay for form to be ready
  
  // Fill in the form fields
  await page.fill('input[name="username"]', username);
  await page.fill('input[name="password"]', password);
  await page.fill('input[name="propertyId"]', propertyId.toString());
  
  // Submit the form
  await page.click('button[type="submit"]');
  
  // Wait for navigation after login
  try {
    await page.waitForURL(/.*property-selection|.*dashboard|.*\/$/, { timeout: 30000 });
    // Wait a bit for page to settle
    await page.waitForTimeout(1000);
    return true;
  } catch {
    // Check if there's an error message
    const errorVisible = await page.locator('.alert, .toast, [role="alert"]').first().isVisible().catch(() => false);
    return !errorVisible;
  }
}

/**
 * Login and wait for property selection page
 * @param {import('@playwright/test').Page} page
 * @param {Object} credentials
 */
export async function loginAndSelectProperty(page, credentials) {
  const loggedIn = await login(page, credentials);
  if (loggedIn) {
    await page.waitForURL(/.*property-selection/, { timeout: 10000 });
  }
  return loggedIn;
}

/**
 * Get authentication credentials
 */
export const credentials = {
  property1: {
    username: 'admin',
    password: '123',
    propertyId: '10001'
  },
  property2: {
    username: 'admin',
    password: '1234',
    propertyId: '10006'
  }
};

