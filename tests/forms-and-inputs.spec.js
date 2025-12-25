import { test, expect } from '@playwright/test';
import { login, credentials } from './helpers/auth';
import { waitForPageLoad } from './helpers/test-helpers';

test.describe('Forms and Inputs Tests', () => {
  test('should test sign-in form with Property 1 credentials', async ({ page }) => {
    await page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Fill form fields
    await page.fill('input[name="username"]', credentials.property1.username);
    await page.fill('input[name="password"]', credentials.property1.password);
    await page.fill('input[name="propertyId"]', credentials.property1.propertyId);
    
    // Verify values
    await expect(page.locator('input[name="username"]')).toHaveValue(credentials.property1.username);
    await expect(page.locator('input[name="password"]')).toHaveValue(credentials.property1.password);
    await expect(page.locator('input[name="propertyId"]')).toHaveValue(credentials.property1.propertyId);
    
    // Submit form
    await page.click('button[type="submit"]');
    
    // Should navigate after successful login
    await page.waitForURL(/.*property-selection|.*dashboard/, { timeout: 30000 });
    const url = page.url();
    expect(url).toMatch(/property-selection|dashboard|\/$/);
  });

  test('should test sign-in form with Property 2 credentials', async ({ page }) => {
    await page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Fill form fields
    await page.fill('input[name="username"]', credentials.property2.username);
    await page.fill('input[name="password"]', credentials.property2.password);
    await page.fill('input[name="propertyId"]', credentials.property2.propertyId);
    
    // Verify values
    await expect(page.locator('input[name="username"]')).toHaveValue(credentials.property2.username);
    await expect(page.locator('input[name="password"]')).toHaveValue(credentials.property2.password);
    await expect(page.locator('input[name="propertyId"]')).toHaveValue(credentials.property2.propertyId);
    
    // Submit form
    await page.click('button[type="submit"]');
    
    // Should navigate after successful login
    await page.waitForURL(/.*property-selection|.*dashboard/, { timeout: 30000 });
    const url = page.url();
    expect(url).toMatch(/property-selection|dashboard|\/$/);
  });

  test('should test form validation on sign-in page', async ({ page }) => {
    await page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Try to submit empty form
    await page.click('button[type="submit"]');
    
    // Wait a bit for validation
    await page.waitForTimeout(1000);
    
    // Should still be on sign-in page or show validation errors
    const url = page.url();
    expect(url).toMatch(/sign-in/);
  });

  test('should test input field interactions', async ({ page }) => {
    await page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    const usernameInput = page.locator('input[name="username"]');
    const passwordInput = page.locator('input[name="password"]');
    const propertyIdInput = page.locator('input[name="propertyId"]');
    
    // Test typing
    await usernameInput.fill('testuser');
    await expect(usernameInput).toHaveValue('testuser');
    
    // Test clearing
    await usernameInput.clear();
    await expect(usernameInput).toHaveValue('');
    
    // Test focus
    await usernameInput.focus();
    await expect(usernameInput).toBeFocused();
    
    // Test password field
    await passwordInput.fill('testpass');
    await expect(passwordInput).toHaveValue('testpass');
    
    // Test property ID field
    await propertyIdInput.fill('12345');
    await expect(propertyIdInput).toHaveValue('12345');
  });

  test('should test form fields on guest registration page', async ({ page }) => {
    await page.goto('/guest-registration', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Look for common form inputs
    const textInputs = page.locator('input[type="text"], input[type="email"], input[type="tel"]');
    const dateInputs = page.locator('input[type="date"]');
    const selects = page.locator('select');
    
    const textCount = await textInputs.count();
    const dateCount = await dateInputs.count();
    const selectCount = await selects.count();
    
    // If form fields exist, verify they're accessible
    if (textCount > 0) {
      await expect(textInputs.first()).toBeVisible();
    }
    
    if (dateCount > 0) {
      await expect(dateInputs.first()).toBeVisible();
    }
    
    if (selectCount > 0) {
      await expect(selects.first()).toBeVisible();
    }
  });
});

