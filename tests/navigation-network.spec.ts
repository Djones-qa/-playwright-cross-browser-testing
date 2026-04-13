import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/SauceDemoPages';

test.describe('Cross Browser Navigation and Network Tests', () => {

  test('should intercept and validate API calls on login', async ({ page }) => {
    const requests: string[] = [];
    page.on('request', req => requests.push(req.url()));
    await page.goto('https://www.saucedemo.com');
    const loginPage = new LoginPage(page);
    await loginPage.loginAndWait('standard_user', 'secret_sauce');
    expect(requests.length).toBeGreaterThan(0);
  });

  test('should have no console errors on login page', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', err => errors.push(err.message));
    await page.goto('https://www.saucedemo.com');
    expect(errors.length).toBe(0);
  });

  test('should have no console errors on inventory page', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', err => errors.push(err.message));
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.loginAndWait('standard_user', 'secret_sauce');
    expect(errors.length).toBe(0);
  });

  test('should navigate back to login after logout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.loginAndWait('standard_user', 'secret_sauce');
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('should handle page reload on inventory', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.loginAndWait('standard_user', 'secret_sauce');
    await page.reload();
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('should navigate to product detail page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.loginAndWait('standard_user', 'secret_sauce');
    await page.locator('.inventory_item_name').first().click();
    await expect(page).toHaveURL(/inventory-item/);
    await expect(page.locator('.inventory_details_name')).toBeVisible();
  });

  test('should complete full checkout flow', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.loginAndWait('standard_user', 'secret_sauce');
    await page.locator('.btn_primary').first().click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('Darrius');
    await page.locator('[data-test="lastName"]').fill('Jones');
    await page.locator('[data-test="postalCode"]').fill('44870');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-two/);
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });

});
