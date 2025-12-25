import { test, expect } from '@playwright/test';
import { login, credentials } from './helpers/auth';
import { waitForPageLoad } from './helpers/test-helpers';

test.describe('Page Interactions and Functionality Tests', () => {
  test.beforeEach(async ({ page }) => {
    const success = await login(page, credentials.property1);
    expect(success).toBe(true);
    await waitForPageLoad(page);
  });

  test('should interact with dashboard page elements', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Check for common dashboard elements
    const body = page.locator('body');
    await expect(body).toBeVisible();
    
    // Check if page has interactive elements
    const buttons = page.locator('button');
    const links = page.locator('a');
    const inputs = page.locator('input');
    
    const buttonCount = await buttons.count();
    const linkCount = await links.count();
    const inputCount = await inputs.count();
    
    // At least some interactive elements should be present
    expect(buttonCount + linkCount + inputCount).toBeGreaterThan(0);
  });

  test('should interact with sales report filters', async ({ page }) => {
    await page.goto('/sales-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Look for common filter elements
    const dateInputs = page.locator('input[type="date"], input[placeholder*="date" i]');
    const selectElements = page.locator('select');
    const filterButtons = page.locator('button:has-text("Filter"), button:has-text("Apply")');
    
    // Check if any filter elements exist
    const dateCount = await dateInputs.count();
    const selectCount = await selectElements.count();
    const buttonCount = await filterButtons.count();
    
    // If filters exist, verify they're visible
    if (dateCount > 0) {
      await expect(dateInputs.first()).toBeVisible();
    }
    
    if (selectCount > 0) {
      await expect(selectElements.first()).toBeVisible();
    }
  });

  test('should interact with flash report page', async ({ page }) => {
    await page.goto('/flash-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Verify page loaded
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
    
    // Check for download or export buttons
    const downloadButtons = page.locator('button:has-text("Download"), button:has-text("Export"), a:has-text("Download")');
    const downloadCount = await downloadButtons.count();
    
    // If download buttons exist, they should be visible
    if (downloadCount > 0) {
      await expect(downloadButtons.first()).toBeVisible();
    }
  });

  test('should navigate between report pages', async ({ page }) => {
    const reportPages = [
      '/sales-report',
      '/house-report',
      '/flash-report',
      '/collection-report'
    ];

    for (const reportPage of reportPages) {
      await page.goto(reportPage, { waitUntil: 'domcontentloaded' });
      await waitForPageLoad(page);
      await expect(page).toHaveURL(new RegExp(reportPage.replace('/', '\\/')));
      
      // Verify page has content
      const bodyContent = await page.locator('body').textContent();
      expect(bodyContent).toBeTruthy();
    }
  });

  test('should test page responsiveness', async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Test tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Test desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*dashboard/);
  });

  test('should test browser back and forward navigation', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    await page.goto('/sales-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*sales-report/);
    
    // Go back
    await page.goBack();
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Go forward
    await page.goForward();
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*sales-report/);
  });

  test('should test page refresh', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    const initialUrl = page.url();
    
    // Refresh page
    await page.reload({ waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Should still be on same page
    expect(page.url()).toBe(initialUrl);
  });
});

