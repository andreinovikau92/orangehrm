import { myTest, expect } from '../fixtures/fixture';
import { LoginPage } from '../pages/login';

myTest('Successful login with valid credentials', async ({ page, startPage }) => {
  // await startPage.login('Admin', 'admin123');
  // await startPage.clickLoginBtn();
  await expect(page.locator('[class="oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module"]')).toHaveText('Dashboard');

});

myTest.only('Verify after clicking Login button and blank fields', async ({ page }) => {
  const loginPage = new LoginPage(page)
  await page.goto('/');
  await loginPage.clickLoginBtn();
  expect(page.getByText('Required').first()).toBeVisible();
});