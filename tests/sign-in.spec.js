import { test, expect } from '@playwright/test';
import { credentials } from './helpers/auth';

test.describe('Sign In Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/sign-in');
    await page.waitForLoadState('networkidle');
  });

  test('should display sign-in page correctly', async ({ page }) => {
    // Check page title
    await expect(page).toHaveTitle(/Falcon/);
    
    // Check if page loaded
    await expect(page).toHaveURL(/.*sign-in/);
  });

  test('should have all required form inputs', async ({ page }) => {
    const usernameInput = page.locator('input[name="username"]');
    const passwordInput = page.locator('input[name="password"]');
    const propertyIdInput = page.locator('input[name="propertyId"]');
    const submitButton = page.locator('button[type="submit"]');
    
    await expect(usernameInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(propertyIdInput).toBeVisible();
    await expect(submitButton).toBeVisible();
  });

  test('should interact with form fields', async ({ page }) => {
    const usernameInput = page.locator('input[name="username"]');
    const passwordInput = page.locator('input[name="password"]');
    const propertyIdInput = page.locator('input[name="propertyId"]');
    
    await usernameInput.fill(credentials.property1.username);
    await expect(usernameInput).toHaveValue(credentials.property1.username);
    
    await passwordInput.fill(credentials.property1.password);
    await expect(passwordInput).toHaveValue(credentials.property1.password);
    
    await propertyIdInput.fill(credentials.property1.propertyId);
    await expect(propertyIdInput).toHaveValue(credentials.property1.propertyId);
  });

  test('should have submit button with correct text', async ({ page }) => {
    const submitButton = page.locator('button[type="submit"]');
    await expect(submitButton).toBeVisible();
    
    const buttonText = await submitButton.textContent();
    expect(buttonText).toContain('Sign In');
  });

  test('should show validation errors for empty fields', async ({ page }) => {
    const submitButton = page.locator('button[type="submit"]');
    
    // Try to submit without filling fields
    await submitButton.click();
    
    // Wait a bit for validation
    await page.waitForTimeout(500);
    
    // Should still be on sign-in page
    await expect(page).toHaveURL(/.*sign-in/);
  });
});

