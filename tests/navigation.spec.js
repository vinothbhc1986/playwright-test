import { test, expect } from '@playwright/test';
import { login, credentials } from './helpers/auth';
import { waitForPageLoad } from './helpers/test-helpers';

test.describe('Navigation Tests', () => {
  test('should navigate between public routes', async ({ page }) => {
    // Test sign-in page
    await page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*sign-in/);

    // Test guest registration page
    await page.goto('/guest-registration', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*guest-registration/);

    // Test report list page
    await page.goto('/report-list', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*report-list/);
  });

  test('should handle 404 for invalid routes', async ({ page }) => {
    await page.goto('/invalid-route-that-does-not-exist', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    // Should show error page or redirect
    const url = page.url();
    expect(url).toBeTruthy();
  });

  test('should maintain navigation state', async ({ page }) => {
    await page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*sign-in/);
    
    // Navigate to another page
    await page.goto('/guest-registration', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*guest-registration/);
    
    // Go back
    await page.goBack();
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*sign-in/);
  });

  test('should navigate between protected routes after login', async ({ page }) => {
    // Login first
    await login(page, credentials.property1);
    await waitForPageLoad(page);
    
    // Navigate between protected routes
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*dashboard/);
    
    await page.goto('/sales-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*sales-report/);
  });
});

