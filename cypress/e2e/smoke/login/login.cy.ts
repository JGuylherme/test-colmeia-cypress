import LoginActions from '../../../support/actions/loginActions'

describe('Login - Happy Path', () => {

  beforeEach(() => {
    LoginActions.visit()
  })

  it('should login successfully without showing invalid credentials modal', () => {
    const email = Cypress.env('BASE_LOGIN')
    const password = Cypress.env('BASE_PASSWORD')

    LoginActions.login(email, password)

    cy.url().should('include', '/dashboard')

    cy.contains('Seu login está incorreto').should('not.exist')
  })

  it('should navigate to password recovery when clicking Esqueceu sua senha?', () => {
    LoginActions.clickForgotPassword()

    cy.location('pathname').should('not.eq', '/')
  })
})