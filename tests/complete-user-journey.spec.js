import { test, expect } from '@playwright/test';
import { login, credentials } from './helpers/auth';
import { waitForPageLoad } from './helpers/test-helpers';

test.describe('Complete User Journey Tests', () => {
  test('Complete journey with Property 1 - Login to Reports', async ({ page }) => {
    // Step 1: Start at sign-in
    await page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*sign-in/);
    
    // Step 2: Login
    const success = await login(page, credentials.property1);
    expect(success).toBe(true);
    await waitForPageLoad(page);
    
    // Step 3: Navigate to property selection or dashboard
    const url = page.url();
    if (!url.includes('dashboard') && !url.includes('property-selection')) {
      await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
      await waitForPageLoad(page);
    }
    
    // Step 4: Navigate through different reports
    const reports = ['/sales-report', '/house-report', '/flash-report'];
    
    for (const report of reports) {
      await page.goto(report, { waitUntil: 'domcontentloaded' });
      await waitForPageLoad(page);
      await expect(page).toHaveURL(new RegExp(report.replace('/', '\\/')));
    }
    
    // Step 5: Return to dashboard
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*dashboard/);
  });

  test('Complete journey with Property 2 - All Reports', async ({ page }) => {
    // Step 1: Login
    const success = await login(page, credentials.property2);
    expect(success).toBe(true);
    await waitForPageLoad(page);
    
    // Step 2: Navigate to dashboard
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Step 3: Navigate through all report pages
    const reports = [
      '/sales-report',
      '/house-report',
      '/flash-report',
      '/collection-report',
      '/sales-segment',
      '/guest-occupancy',
      '/property-wise-flash-report',
      '/petty-cash-report'
    ];
    
    for (const report of reports) {
      const timeout = report === '/sales-segment' ? 60000 : 30000;
      await page.goto(report, { waitUntil: 'domcontentloaded', timeout });
      
      if (report === '/sales-segment') {
        await page.waitForURL(new RegExp(report.replace('/', '\\/')), { timeout: 30000 });
        await page.waitForSelector('body', { state: 'attached', timeout: 10000 });
        await page.waitForTimeout(2000);
      } else {
        await waitForPageLoad(page);
      }
      
      await expect(page).toHaveURL(new RegExp(report.replace('/', '\\/')));
    }
  });

  test('User journey - Dashboard to HMS Dashboard', async ({ page }) => {
    await login(page, credentials.property1);
    await waitForPageLoad(page);
    
    // Navigate to main dashboard
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Navigate to HMS Dashboard
    await page.goto('/hms-dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*hms-dashboard/);
    
    // Navigate to HMS Dashboard 1
    await page.goto('/hms-dashboard1', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*hms-dashboard1/);
    
    // Return to main dashboard
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*dashboard/);
  });

  test('User journey - Public pages navigation', async ({ page }) => {
    // Test public pages without authentication
    const publicPages = [
      '/sign-in',
      '/guest-registration',
      '/checkout-details',
      '/report-list',
      '/review',
      '/menu-card',
      '/restaurant-menu'
    ];
    
    for (const publicPage of publicPages) {
      await page.goto(publicPage, { waitUntil: 'domcontentloaded' });
      await waitForPageLoad(page);
      await expect(page).toHaveURL(new RegExp(publicPage.replace('/', '\\/')));
    }
  });

  test('User journey - Session persistence', async ({ page }) => {
    // Login
    await login(page, credentials.property1);
    await waitForPageLoad(page);
    
    // Navigate to dashboard
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Navigate to multiple pages
    await page.goto('/sales-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    await page.goto('/house-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    
    // Should still be authenticated
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*dashboard/);
  });
});

