import { test, expect } from '@playwright/test';
import { LoginPage, InventoryPage } from '../pages/SauceDemoPages';

test.describe('Cross Browser Inventory Tests', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.loginAndWait('standard_user', 'secret_sauce');
  });

  test('should display inventory page after login', async ({ page }) => {
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('should display 6 products on inventory page', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const count = await inventory.getItemCount();
    expect(count).toBe(6);
  });

  test('should add item to cart and update badge', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addFirstItemToCart();
    const count = await inventory.getCartCount();
    expect(count).toBe('1');
  });

  test('should navigate to cart page', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.cartIcon.click();
    await expect(page).toHaveURL(/cart/);
  });

  test('should sort products by price low to high', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortDropdown.waitFor({ state: 'visible' });
    await inventory.sortDropdown.selectOption('lohi');
    const prices = await page.locator('.inventory_item_price').allInnerTexts();
    const numericPrices = prices.map(p => parseFloat(p.replace('$', '')));
    const sorted = [...numericPrices].sort((a, b) => a - b);
    expect(numericPrices).toEqual(sorted);
  });

  test('should sort products by name A to Z', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortDropdown.waitFor({ state: 'visible' });
    await inventory.sortDropdown.selectOption('az');
    const names = await page.locator('.inventory_item_name').allInnerTexts();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test('should open burger menu', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.burgerMenu.click();
    await expect(page.locator('.bm-menu')).toBeVisible();
  });

  test('should display product images', async ({ page }) => {
    const images = page.locator('.inventory_item_img img');
    const count = await images.count();
    expect(count).toBe(6);
    for (let i = 0; i < count; i++) {
      await expect(images.nth(i)).toBeVisible();
    }
  });

});
