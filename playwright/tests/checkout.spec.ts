import { test } from '../fixtures';

test('checkout two items end to end', async ({ loggedIn, cartPage, checkoutPage }) => {
  await loggedIn.addToCart('Sauce Labs Backpack', 'Sauce Labs Onesie');
  await loggedIn.openCart();
  await cartPage.expectItems(['Sauce Labs Backpack', 'Sauce Labs Onesie']);

  await cartPage.checkout();
  await checkoutPage.fillCustomer({ firstName: 'Ada', lastName: 'Lovelace', postalCode: '45801' });
  await checkoutPage.expectSubtotal(29.99 + 7.99);
  await checkoutPage.finish();
  await checkoutPage.expectOrderComplete();
});

test('checkout requires a first name', async ({ loggedIn, cartPage, checkoutPage }) => {
  await loggedIn.addToCart('Sauce Labs Bolt T-Shirt');
  await loggedIn.openCart();
  await cartPage.checkout();
  await checkoutPage.continueButton.click();
  await checkoutPage.error.waitFor();
  await test.expect(checkoutPage.error).toContainText('First Name is required');
});
