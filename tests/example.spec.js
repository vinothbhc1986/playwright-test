import { test, expect } from '@playwright/test';
import { login, credentials } from './helpers/auth';
import { waitForPageLoad } from './helpers/test-helpers';

test.describe('Basic Page Navigation', () => {
  test('should load the sign-in page', async ({ page }) => {
    await page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveTitle(/Falcon/);
    await expect(page).toHaveURL(/.*sign-in/);
  });

  test('should display sign-in form elements', async ({ page }) => {
    await page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    const form = page.locator('form').first();
    await expect(form).toBeVisible();
    
    const usernameField = page.locator('input[name="username"]');
    const passwordField = page.locator('input[name="password"]');
    const propertyIdField = page.locator('input[name="propertyId"]');
    
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    await expect(propertyIdField).toBeVisible();
  });
});

test.describe('Dashboard Tests', () => {
  test('should navigate to dashboard after login', async ({ page }) => {
    // Login first
    const success = await login(page, credentials.property1);
    expect(success).toBe(true);
    
    // Navigate to dashboard
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*dashboard/);
  });
});

test.describe('Responsive Design', () => {
  test('should work on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await expect(page).toHaveTitle(/Falcon/);
  });

  test('should work on tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    await expect(page).toHaveTitle(/Falcon/);
  });
});

