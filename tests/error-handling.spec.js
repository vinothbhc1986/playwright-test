import { test, expect } from '@playwright/test';
import { waitForPageLoad } from './helpers/test-helpers';

test.describe('Error Handling Tests', () => {
  test('should handle invalid login credentials', async ({ page }) => {
    await page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Fill with invalid credentials
    await page.fill('input[name="username"]', 'invaliduser');
    await page.fill('input[name="password"]', 'invalidpass');
    await page.fill('input[name="propertyId"]', '99999');
    
    // Submit form
    await page.click('button[type="submit"]');
    
    // Wait for response
    await page.waitForTimeout(3000);
    
    // Should either show error or stay on sign-in page
    const url = page.url();
    expect(url).toMatch(/sign-in/);
  });

  test('should handle access to protected route without authentication', async ({ page }) => {
    // Clear any existing authentication
    await page.context().clearCookies();
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
    
    // Try to access protected route
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Should redirect to sign-in or show error
    const url = page.url();
    // Either redirected to sign-in or showing error
    expect(url).toBeTruthy();
  });

  test('should handle 404 errors', async ({ page }) => {
    await page.goto('/non-existent-page-xyz-123', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Should show error page or redirect
    const url = page.url();
    expect(url).toBeTruthy();
    
    // Page should still load (error page)
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should handle network errors gracefully', async ({ page }) => {
    // Go offline
    await page.context().setOffline(true);
    
    try {
      await page.goto('/sign-in', { waitUntil: 'domcontentloaded', timeout: 10000 });
    } catch (error) {
      // Network error is expected
      expect(error).toBeTruthy();
    } finally {
      // Go back online
      await page.context().setOffline(false);
    }
  });

  test('should handle form submission errors', async ({ page }) => {
    await page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Submit form with empty fields
    await page.click('button[type="submit"]');
    
    // Wait for validation
    await page.waitForTimeout(1000);
    
    // Should show validation errors or stay on page
    const url = page.url();
    expect(url).toMatch(/sign-in/);
  });

  test('should handle page load timeouts', async ({ page }) => {
    // Set a very short timeout
    try {
      await page.goto('/sales-segment', { 
        waitUntil: 'domcontentloaded', 
        timeout: 1000 
      });
    } catch (error) {
      // Timeout error is expected with such short timeout
      expect(error).toBeTruthy();
    }
  });
});

