import LoginActions from '../../../support/actions/loginActions'

describe('Login Bug Investigation', () => {

  beforeEach(() => {
    LoginActions.visit()
  })

  it('should incorrectly show invalid login modal even with valid credentials', () => {
    const email = Cypress.env('BASE_LOGIN')
    const password = Cypress.env('BASE_PASSWORD')

    LoginActions.login(email, password)

    cy.contains('Seu login está incorreto').should('be.visible')

    LoginActions.continueAfterUnexpectedModal()

    cy.url().should('include', '/dashboard')
  })
})