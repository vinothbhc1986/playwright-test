import { test, expect } from '@playwright/test';
import { login, credentials } from './helpers/auth';

test.describe('Authentication Tests', () => {
  test('should login successfully with Property 1 credentials', async ({ page }) => {
    const success = await login(page, credentials.property1);
    expect(success).toBe(true);
    
    // Should navigate to property-selection or dashboard
    const url = page.url();
    expect(url).toMatch(/property-selection|dashboard|\/$/);
  });

  test('should login successfully with Property 2 credentials', async ({ page }) => {
    const success = await login(page, credentials.property2);
    expect(success).toBe(true);
    
    // Should navigate to property-selection or dashboard
    const url = page.url();
    expect(url).toMatch(/property-selection|dashboard|\/$/);
  });

  test('should display error for invalid credentials', async ({ page }) => {
    await page.goto('/sign-in');
    await page.waitForLoadState('networkidle');
    
    // Fill with invalid credentials
    await page.fill('input[name="username"]', 'invalid');
    await page.fill('input[name="password"]', 'invalid');
    await page.fill('input[name="propertyId"]', '99999');
    
    // Submit the form
    await page.click('button[type="submit"]');
    
    // Should stay on sign-in page or show error
    await page.waitForTimeout(2000);
    const url = page.url();
    expect(url).toMatch(/sign-in/);
  });

  test('should have all required form fields', async ({ page }) => {
    await page.goto('/sign-in');
    await page.waitForLoadState('networkidle');
    
    const usernameField = page.locator('input[name="username"]');
    const passwordField = page.locator('input[name="password"]');
    const propertyIdField = page.locator('input[name="propertyId"]');
    const submitButton = page.locator('button[type="submit"]');
    
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    await expect(propertyIdField).toBeVisible();
    await expect(submitButton).toBeVisible();
  });
});

