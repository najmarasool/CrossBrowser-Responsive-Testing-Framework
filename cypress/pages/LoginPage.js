class LoginPage {
  elements = {
    usernameInput: () => cy.get('#user-name'),
    passwordInput: () => cy.get('#password'),
    loginButton: () => cy.get('#login-button'),
  };

  visit() {
    cy.visit('/');
  }

  enterUsername(username) {
    this.elements.usernameInput().clear();
    if (username) {
      this.elements.usernameInput().type(username);
    }
  }

  enterPassword(password) {
    this.elements.passwordInput().clear();
    if (password) {
      this.elements.passwordInput().type(password);
    }
  }

  clickLogin() {
    this.elements.loginButton().click();
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }
}

export default new LoginPage();
