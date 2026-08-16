import LoginPage from '../pages/LoginPage';
import ProductsPage from '../pages/ProductsPage';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';

// Custom command: set the browser viewport by a named size (mobile/tablet/desktop)
Cypress.Commands.add('setViewport', (viewport) => {
  cy.viewport(viewport.width, viewport.height);
});

// Custom command: login using standard user credentials
Cypress.Commands.add('loginAsStandardUser', () => {
  const username = 'standard_user';
  const password = 'secret_sauce';
  LoginPage.visit();
  LoginPage.login(username, password);
});

// Custom command: verify we landed on the products/inventory page
Cypress.Commands.add('shouldBeOnProductsPage', () => {
  cy.url().should('include', '/inventory.html');
});

// Custom command: add a list of products to the cart by name
Cypress.Commands.add('addProductsToCart', (productNames) => {
  productNames.forEach((name) => {
    ProductsPage.addProductToCartByName(name);
  });
});

// Custom command: complete the entire checkout-to-payment-confirmation flow
Cypress.Commands.add('completeCheckout', (customer) => {
  ProductsPage.goToCart();
  CartPage.clickCheckout();
  CheckoutPage.fillCustomerInfo(customer);
  CheckoutPage.clickContinue();
  CheckoutPage.clickFinish();
});
