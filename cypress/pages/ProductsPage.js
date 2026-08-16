class ProductsPage {
  elements = {
    pageTitle: () => cy.get('.title'),
    menuButton: () => cy.get('#react-burger-menu-btn'),
    cartBadge: () => cy.get('.shopping_cart_badge'),
    cartIcon: () => cy.get('.shopping_cart_link'),
  };

  getPageTitle() {
    return this.elements.pageTitle();
  }

  getMenuButton() {
    return this.elements.menuButton();
  }

  addProductToCartByName(name) {
    cy.contains('.inventory_item', name).within(() => {
      cy.get('button').click();
    });
  }

  getCartBadgeCount() {
    return this.elements.cartBadge();
  }

  goToCart() {
    this.elements.cartIcon().click();
  }
}

export default new ProductsPage();