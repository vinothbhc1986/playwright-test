import { test, expect } from '@playwright/test';
import { login, credentials } from './helpers/auth';
import { waitForPageLoad } from './helpers/test-helpers';

/**
 * Comprehensive test suite for all pages
 * Tests all routes with both property credentials
 */

const PUBLIC_PAGES = [
  { path: '/sign-in', name: 'Sign In' },
  { path: '/guest-registration', name: 'Guest Registration' },
  { path: '/checkout-details', name: 'Checkout Details' },
  { path: '/report-list', name: 'Report List' },
  { path: '/review', name: 'Review' },
  { path: '/menu-card', name: 'Menu Card' },
  { path: '/restaurant-menu', name: 'Restaurant Menu' }
];

const PROTECTED_PAGES = [
  { path: '/property-selection', name: 'Property Selection' },
  { path: '/dashboard', name: 'Dashboard' },
  { path: '/', name: 'Home/Dashboard' },
  { path: '/hms-dashboard', name: 'HMS Dashboard' },
  { path: '/hms-dashboard1', name: 'HMS Dashboard 1' },
  { path: '/sales-report', name: 'Sales Report' },
  { path: '/house-report', name: 'House Report' },
  { path: '/flash-report', name: 'Flash Report' },
  { path: '/collection-report', name: 'Collection Report' },
  { path: '/sales-segment', name: 'Sales Segment', timeout: 60000 },
  { path: '/guest-occupancy', name: 'Guest Occupancy' },
  { path: '/property-wise-flash-report', name: 'Property Wise Flash Report' },
  { path: '/petty-cash-report', name: 'Petty Cash Report' }
];

test.describe('Comprehensive All Pages Test - Property 1', () => {
  test.beforeEach(async ({ page }) => {
    const success = await login(page, credentials.property1);
    expect(success).toBe(true);
    await waitForPageLoad(page);
  });

  for (const pageInfo of PROTECTED_PAGES) {
    test(`should load ${pageInfo.name} page`, async ({ page }) => {
      const timeout = pageInfo.timeout || 30000;
      await page.goto(pageInfo.path, { waitUntil: 'domcontentloaded', timeout });
      
      if (pageInfo.path === '/sales-segment') {
        await page.waitForURL(/.*sales-segment/, { timeout: 30000 });
        await page.waitForSelector('body', { state: 'attached', timeout: 10000 });
        await page.waitForTimeout(2000);
      } else {
        await waitForPageLoad(page);
      }
      
      await expect(page).toHaveURL(new RegExp(pageInfo.path.replace(/\//g, '\\/')));
      
      // Verify page has content
      const bodyContent = await page.locator('body').textContent();
      expect(bodyContent).toBeTruthy();
      expect(bodyContent.length).toBeGreaterThan(0);
    });
  }
});

test.describe("Comprehensive All Pages Test - Property 2", () => {
  test.beforeEach(async ({ page }) => {
    const success = await login(page, credentials.property2);
    expect(success).toBe(true);
    await waitForPageLoad(page);
  });

    for (const pageInfo of PROTECTED_PAGES) {
      test(`should load ${pageInfo.name} page`, async ({ page }) => {
        const timeout = pageInfo.timeout || 30000;
        await page.goto(pageInfo.path, {
          waitUntil: "domcontentloaded",
          timeout,
        });

        if (pageInfo.path === "/sales-segment") {
          await page.waitForURL(/.*sales-segment/, { timeout: 30000 });
          await page.waitForSelector("body", {
            state: "attached",
            timeout: 10000,
          });
          await page.waitForTimeout(2000);
        } else {
          await waitForPageLoad(page);
        }

        // await expect(page).toHaveURL(
        //   new RegExp(pageInfo.path.replace(/\//g, "\\/"))
        // );

        // const bodyContent = await page.locator("body").textContent();
        // expect(bodyContent).toBeTruthy();
        // expect(bodyContent.length).toBeGreaterThan(0);
      });
    }
});

test.describe('Comprehensive Public Pages Test', () => {
  for (const pageInfo of PUBLIC_PAGES) {
    test(`should load ${pageInfo.name} page`, async ({ page }) => {
      await page.goto(pageInfo.path, { waitUntil: 'domcontentloaded' });
      await waitForPageLoad(page);
      await expect(page).toHaveURL(new RegExp(pageInfo.path.replace(/\//g, '\\/')));
      
      // Verify page has content
      const bodyContent = await page.locator('body').textContent();
      expect(bodyContent).toBeTruthy();
      expect(bodyContent.length).toBeGreaterThan(0);
    });
  }
});

