import { test } from '../fixtures';
import { users } from '../data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user lands on the products page', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard);
    await inventoryPage.expectLoaded();
  });

  test('locked out user is blocked with a clear message', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut);
    await loginPage.expectError('Sorry, this user has been locked out.');
  });

  test('empty form asks for a username', async ({ loginPage }) => {
    await loginPage.loginButton.click();
    await loginPage.expectError('Username is required');
  });
});
