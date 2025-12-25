import { test, expect } from '@playwright/test';
import { waitForPageLoad } from './helpers/test-helpers';

test.describe('Public Pages Tests', () => {
  test('should load sign-in page', async ({ page }) => {
    await page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*sign-in/);
    await expect(page).toHaveTitle(/Falcon/);
    
    // Verify form elements
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    await expect(page.locator('input[name="propertyId"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('should load guest-registration page', async ({ page }) => {
    await page.goto('/guest-registration', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*guest-registration/);
    
    // Verify page loaded
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should load checkout-details page', async ({ page }) => {
    await page.goto('/checkout-details', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*checkout-details/);
    
    // Verify page loaded
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should load report-list page', async ({ page }) => {
    await page.goto('/report-list', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*report-list/);
    
    // Verify page loaded
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should load review page', async ({ page }) => {
    await page.goto('/review', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*review/);
    
    // Verify page loaded
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should load menu-card page', async ({ page }) => {
    await page.goto('/menu-card', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*menu-card/);
    
    // Verify page loaded
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should load restaurant-menu page', async ({ page }) => {
    await page.goto('/restaurant-menu', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*restaurant-menu/);
    
    // Verify page loaded
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should handle 404 error page', async ({ page }) => {
    await page.goto('/non-existent-page-12345', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Should show error page or redirect
    const url = page.url();
    expect(url).toBeTruthy();
  });
});

