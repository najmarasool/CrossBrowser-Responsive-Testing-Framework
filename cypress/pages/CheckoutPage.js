class CheckoutPage {
  elements = {
    firstNameInput: () => cy.get('#first-name'),
    lastNameInput: () => cy.get('#last-name'),
    zipCodeInput: () => cy.get('#postal-code'),
    continueButton: () => cy.get('#continue'),
    summaryTotal: () => cy.get('.summary_total_label'),
    finishButton: () => cy.get('#finish'),
    completeHeader: () => cy.get('.complete-header'),
  };

  fillCustomerInfo(customer) {
    if (customer.firstName) this.elements.firstNameInput().clear().type(customer.firstName);
    if (customer.lastName) this.elements.lastNameInput().clear().type(customer.lastName);
    if (customer.zipCode) this.elements.zipCodeInput().clear().type(customer.zipCode);
  }

  clickContinue() {
    this.elements.continueButton().click();
  }

  getTotal() {
    return this.elements.summaryTotal();
  }

  clickFinish() {
    this.elements.finishButton().click();
  }

  getCompleteHeader() {
    return this.elements.completeHeader();
  }
}

export default new CheckoutPage();
