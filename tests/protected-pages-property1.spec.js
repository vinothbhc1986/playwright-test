import { test, expect } from '@playwright/test';
import { login, credentials } from './helpers/auth';
import { waitForPageLoad } from './helpers/test-helpers';

test.describe('Protected Pages Tests - Property 1 (10001)', () => {
  test.beforeEach(async ({ page }) => {
    const success = await login(page, credentials.property1);
    expect(success).toBe(true);
    await waitForPageLoad(page);
  });

  test('should access and verify property-selection page', async ({ page }) => {
    await page.goto('/property-selection', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*property-selection/);
    
    // Verify page content
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should access and verify dashboard page', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Verify page has content
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
    expect(bodyContent.length).toBeGreaterThan(0);
  });

  test('should access and verify home route (/)', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    const url = page.url();
    expect(url).toMatch(/dashboard|\/$/);
  });

  test('should access and verify HMS Dashboard page', async ({ page }) => {
    await page.goto('/hms-dashboard', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*hms-dashboard/);
    
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should access and verify HMS Dashboard 1 page', async ({ page }) => {
    await page.goto('/hms-dashboard1', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*hms-dashboard1/);
    
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should access and verify Sales Report page', async ({ page }) => {
    await page.goto('/sales-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*sales-report/);
    
    // Check for common report elements
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should access and verify House Report page', async ({ page }) => {
    await page.goto('/house-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*house-report/);
    
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should access and verify Flash Report page', async ({ page }) => {
    await page.goto('/flash-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*flash-report/);
    
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should access and verify Collection Report page', async ({ page }) => {
    await page.goto('/collection-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*collection-report/);
    
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should access and verify Sales Segment page', async ({ page }) => {
    await page.goto('/sales-segment', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForURL(/.*sales-segment/, { timeout: 30000 });
    await page.waitForSelector('body', { state: 'attached', timeout: 10000 });
    await page.waitForTimeout(2000);
    await expect(page).toHaveURL(/.*sales-segment/);
    
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should access and verify Guest Occupancy page', async ({ page }) => {
    await page.goto('/guest-occupancy', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*guest-occupancy/);
    
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should access and verify Property Wise Flash Report page', async ({ page }) => {
    await page.goto('/property-wise-flash-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*property-wise-flash-report/);
    
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });

  test('should access and verify Petty Cash Report page', async ({ page }) => {
    await page.goto('/petty-cash-report', { waitUntil: 'domcontentloaded' });
    await waitForPageLoad(page);
    await expect(page).toHaveURL(/.*petty-cash-report/);
    
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
  });
});

