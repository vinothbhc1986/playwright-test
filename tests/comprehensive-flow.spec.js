import { test, expect } from '@playwright/test';
import { login, credentials } from './helpers/auth';
import { waitForPageLoad } from './helpers/test-helpers';

test.describe('Comprehensive User Flow Tests', () => {
  test('Complete flow with Property 1 - Login to Dashboard', async ({ page }) => {
    // Step 1: Navigate to sign-in
    await page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*sign-in/);

    // Step 2: Login
    const success = await login(page, credentials.property1);
    expect(success).toBe(true);

    // Step 3: Should be on property-selection or dashboard
    await waitForPageLoad(page);
    const url = page.url();
    expect(url).toMatch(/property-selection|dashboard|\/$/);

    // Step 4: Navigate to dashboard if not already there
    if (!url.includes('dashboard')) {
      await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
      await waitForPageLoad(page);
    }

    // Step 5: Verify dashboard loaded
    await expect(page).toHaveURL(/.*dashboard/);
  });

  test('Complete flow with Property 2 - Login to Reports', async ({ page }) => {
    // Step 1: Login
    const success = await login(page, credentials.property2);
    expect(success).toBe(true);
    await waitForPageLoad(page);

    // Step 2: Navigate to dashboard
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*dashboard/);

    // Step 3: Navigate to sales report
    await page.goto('/sales-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*sales-report/);

    // Step 4: Navigate to flash report
    await page.goto('/flash-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*flash-report/);
  });

  test('Navigation between protected pages with Property 1', async ({ page }) => {
    // Login
    await login(page, credentials.property1);
    await waitForPageLoad(page);

    // Navigate through multiple pages
    const pages = [
      '/dashboard',
      '/sales-report',
      '/house-report',
      '/flash-report',
      '/collection-report'
    ];

    for (const pagePath of pages) {
      await page.goto(pagePath, { waitUntil: 'domcontentloaded' });
      await waitForPageLoad(page);
      await expect(page).toHaveURL(new RegExp(pagePath.replace('/', '\\/')));
    }
  });

  test('Navigation between protected pages with Property 2', async ({ page }) => {
    // Login
    await login(page, credentials.property2);
    await waitForPageLoad(page);

    // Navigate through multiple pages
    const pages = [
      '/dashboard',
      '/sales-segment',
      '/guest-occupancy',
      '/property-wise-flash-report',
      '/petty-cash-report'
    ];

    for (const pagePath of pages) {
      const timeout = pagePath === '/sales-segment' ? 60000 : 30000;
      await page.goto(pagePath, { waitUntil: 'domcontentloaded', timeout });
      if (pagePath === '/sales-segment') {
        await page.waitForURL(new RegExp(pagePath.replace('/', '\\/')), { timeout: 30000 });
        await page.waitForSelector('body', { state: 'attached', timeout: 10000 });
        await page.waitForTimeout(2000);
      } else {
        await waitForPageLoad(page);
      }
      await expect(page).toHaveURL(new RegExp(pagePath.replace('/', '\\/')));
    }
  });

  test('Verify page content loads correctly - Property 1', async ({ page }) => {
    await login(page, credentials.property1);
    await waitForPageLoad(page);

    // Check dashboard
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
    expect(bodyContent.length).toBeGreaterThan(0);
  });

  test('Verify page content loads correctly - Property 2', async ({ page }) => {
    await login(page, credentials.property2);
    await waitForPageLoad(page);

    // Check dashboard
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
    expect(bodyContent.length).toBeGreaterThan(0);
  });
});

