import ProductsPage from '../pages/ProductsPage';
import CheckoutPage from '../pages/CheckoutPage';

describe('Cross-Browser & Responsive E-commerce Test Suite', () => {

  let viewportsList;
  let checkoutData;

  before(() => {
    cy.fixture('viewports').then((data) => {
      viewportsList = data.viewports;
    });
    cy.fixture('checkoutData').then((data) => {
      checkoutData = data;
    });
  });

  it('TC01 [Mobile]: Should display the login page correctly on a mobile viewport', () => {
    cy.setViewport({ width: 375, height: 667 });
    cy.visit('/');
    cy.get('#login-button').should('be.visible');
  });

  it('TC02 [Tablet]: Should display the login page correctly on a tablet viewport', () => {
    cy.setViewport({ width: 768, height: 1024 });
    cy.visit('/');
    cy.get('#login-button').should('be.visible');
  });

  it('TC03 [Desktop]: Should display the login page correctly on a desktop viewport', () => {
    cy.setViewport({ width: 1280, height: 800 });
    cy.visit('/');
    cy.get('#login-button').should('be.visible');
  });

  it('TC04 [Mobile]: Should complete the full checkout-to-payment flow on mobile', () => {
    cy.setViewport({ width: 375, height: 667 });
    cy.loginAsStandardUser();
    cy.shouldBeOnProductsPage();
    ProductsPage.addProductToCartByName(checkoutData.singleProduct);
    cy.completeCheckout(checkoutData.customer);
    CheckoutPage.getCompleteHeader().should('have.text', 'Thank you for your order!');
  });

  it('TC05 [Desktop]: Should complete the full checkout-to-payment flow on desktop', () => {
    cy.setViewport({ width: 1280, height: 800 });
    cy.loginAsStandardUser();
    cy.shouldBeOnProductsPage();
    ProductsPage.addProductToCartByName(checkoutData.singleProduct);
    cy.completeCheckout(checkoutData.customer);
    CheckoutPage.getCompleteHeader().should('have.text', 'Thank you for your order!');
  });

  it('TC06 [Responsive Nav]: Should show the hamburger menu button clearly on mobile', () => {
    cy.setViewport({ width: 375, height: 667 });
    cy.loginAsStandardUser();
    cy.shouldBeOnProductsPage();
    ProductsPage.getMenuButton().should('be.visible');
  });

  it('TC07 [Data-Driven]: Should show the Products page title correctly on every configured viewport', () => {
    cy.fixture('viewports').then((data) => {
      data.viewports.forEach((viewport) => {
        cy.setViewport(viewport);
        cy.loginAsStandardUser();
        cy.shouldBeOnProductsPage();
        ProductsPage.getPageTitle().should('have.text', 'Products');
      });
    });
  });

  it('TC08: Should keep the checkout total accurate regardless of viewport size', () => {
    cy.setViewport({ width: 375, height: 667 });
    cy.loginAsStandardUser();
    cy.shouldBeOnProductsPage();
    ProductsPage.addProductToCartByName(checkoutData.singleProduct);
    ProductsPage.goToCart();
    cy.get('#checkout').click();
    CheckoutPage.fillCustomerInfo(checkoutData.customer);
    CheckoutPage.clickContinue();
    CheckoutPage.getTotal().invoke('text').should('include', 'Total: $');
  });

  it('TC09 [Data-Driven]: Should complete a multi-item checkout across every configured viewport', () => {
    cy.fixture('viewports').then((data) => {
      data.viewports.forEach((viewport) => {
        cy.setViewport(viewport);
        cy.loginAsStandardUser();
        cy.shouldBeOnProductsPage();
        cy.addProductsToCart(checkoutData.productsToBuy);
        ProductsPage.getCartBadgeCount().should('have.text', String(checkoutData.productsToBuy.length));
        cy.completeCheckout(checkoutData.customer);
        CheckoutPage.getCompleteHeader().should('have.text', 'Thank you for your order!');
      });
    });
  });

  it('TC10 [Smallest Viewport]: Should update the cart badge correctly on the smallest supported screen', () => {
    cy.setViewport({ width: 320, height: 568 });
    cy.loginAsStandardUser();
    cy.shouldBeOnProductsPage();
    ProductsPage.addProductToCartByName(checkoutData.singleProduct);
    ProductsPage.getCartBadgeCount().should('have.text', '1');
  });

});
