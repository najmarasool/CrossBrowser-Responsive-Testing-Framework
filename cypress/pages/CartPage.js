class CartPage {
  elements = {
    cartItems: () => cy.get('.cart_item'),
    checkoutButton: () => cy.get('#checkout'),
  };

  getCartItemCount() {
    return this.elements.cartItems();
  }

  clickCheckout() {
    this.elements.checkoutButton().click();
  }
}

export default new CartPage();
