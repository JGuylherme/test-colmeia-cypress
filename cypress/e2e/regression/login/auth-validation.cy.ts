import LoginActions from '../../../support/actions/loginActions'
import LoginPage from '../../../support/pages/LoginPage'

describe('Login Validation', () => {
  beforeEach(() => {
    LoginActions.visit()
  })

  it('should show required error messages when email and password are empty', () => {
    LoginActions.submit()

    cy.contains('Email Usuário ou senha inválidos').should('be.visible')
    cy.contains('Password Usuário ou senha inválidos').should('be.visible')
  })

  it('should show invalid email error when email format is incorrect without clicking submit', () => {
    LoginActions.fillEmail('test')

    cy.contains('Email inválido').should('be.visible')
  })

  it('should show invalid credentials when wrong email and wrong password are submitted', () => {
    LoginActions.login('teste', 'teste')

    cy.contains('Email Usuário ou senha inválidos').should('be.visible')
    cy.contains('Password Usuário ou senha inválidos').should('be.visible')
  })
})
