import { test, expect } from '@playwright/test';
import { login, credentials } from './helpers/auth';
import { waitForPageLoad } from './helpers/test-helpers';

test.describe('All Pages Tests - Property 2 (10006)', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    const success = await login(page, credentials.property2);
    expect(success).toBe(true);
    await waitForPageLoad(page);
  });``

    // test("should access property-selection page", async ({ page }) => {
    //   await page.goto("/property-selection", { waitUntil: "domcontentloaded" });
    //   await waitForPageLoad(page);
    //   await expect(page).toHaveURL(/.*property-selection/);
    // });

  test('should access dashboard page', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*dashboard/);
  });

  test('should access home/dashboard route', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    const url = page.url();
    expect(url).toMatch(/dashboard|\/$/);
  });

  test('should access HMS Dashboard page', async ({ page }) => {
    await page.goto('/hms-dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*hms-dashboard/);
  });

  test('should access HMS Dashboard 1 page', async ({ page }) => {
    await page.goto('/hms-dashboard1', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*hms-dashboard1/);
  });

  test('should access Sales Report page', async ({ page }) => {
    await page.goto('/sales-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*sales-report/);
  });

  test('should access House Report page', async ({ page }) => {
    await page.goto('/house-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*house-report/);
  });

  test('should access Flash Report page', async ({ page }) => {
    await page.goto('/flash-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*flash-report/);
  });

  test('should access Collection Report page', async ({ page }) => {
    await page.goto('/collection-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*collection-report/);
  });

  test('should access Sales Segment page', async ({ page }) => {
    await page.goto('/sales-segment', { waitUntil: 'domcontentloaded', timeout: 60000 });
    // Wait for page to load and check URL
    await page.waitForURL(/.*sales-segment/, { timeout: 30000 });
    // Wait for body content to be present
    await page.waitForSelector('body', { state: 'attached', timeout: 10000 });
    // Give additional time for content to render
    await page.waitForTimeout(2000);
    await expect(page).toHaveURL(/.*sales-segment/);
  });

  test('should access Guest Occupancy page', async ({ page }) => {
    await page.goto('/guest-occupancy', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*guest-occupancy/);
  });

  test('should access Property Wise Flash Report page', async ({ page }) => {
    await page.goto('/property-wise-flash-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*property-wise-flash-report/);
  });

  test('should access Petty Cash Report page', async ({ page }) => {
    await page.goto('/petty-cash-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*petty-cash-report/);
  });

  test('should access public routes without authentication', async ({ page }) => {
    // Logout by clearing storage
    await page.context().clearCookies();
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });

    // Test public routes
    await page.goto('/guest-registration', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*guest-registration/);

    await page.goto('/checkout-details', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*checkout-details/);

    await page.goto('/report-list', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*report-list/);
  });
});

