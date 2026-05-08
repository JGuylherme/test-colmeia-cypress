import LoginPage from '../pages/LoginPage'

class LoginActions {

  visit() {
    cy.visit('/')
  }

  fillEmail(email: string) {
    cy.get(LoginPage.emailInput)
      .should('be.visible')
      .type(email)
  }

  fillPassword(password: string) {
    cy.get(LoginPage.passwordInput)
      .should('be.visible')
      .type(password)
  }

  submit() {
    cy.get(LoginPage.loginButton)
      .should('be.visible')
      .click()
  }

  clickForgotPassword() {
    cy.contains('a', 'Esqueceu sua senha?')
      .should('be.visible')
      .click()
  }

  login(email: string, password: string) {
    this.fillEmail(email)
    this.fillPassword(password)
    this.submit()
  }

  loginFromFixture() {
    const email = Cypress.env('BASE_LOGIN')
    const password = Cypress.env('BASE_PASSWORD')
    this.login(email, password)

    cy.get('body').then(($body) => {
      const continueButton = $body
        .find('button')
        .filter((_, el) => el.textContent?.trim() === 'Continuar')

      if (continueButton.length) {
        cy.wrap(continueButton).click()
      }
    })
  }

  continueAfterUnexpectedModal() {
    cy.contains('button', 'Continuar').click()
  }
}

export default new LoginActions()