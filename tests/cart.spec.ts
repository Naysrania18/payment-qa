
import { test, expect } from '@playwright/test';

test('Login and add a product to the cart', async ({ page }) => {
  // Navigate to SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Verify successful login
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');

  // Add Sauce Labs Backpack to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Verify cart badge
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Cart icon click karo
  await page.locator('[data-test="shopping-cart-link"]').click();

  // 1. Confirm cart page opened
  await expect(page).toHaveURL(/cart\.html/);

  // 2. Verify exactly 1 item and it is the Backpack
  const cartItems = page.locator('[data-test="inventory-item-name"]');

  await expect(cartItems).toHaveCount(1);
  await expect(cartItems).toHaveText('Sauce Labs Backpack');

  // Verify checkout button is visible
  await expect(page.locator('[data-test="checkout"]')).toBeVisible();
});
