import LoginActions from '../../support/actions/loginActions'
import LoginPage from '../../support/pages/LoginPage'

describe('Login Security', () => {
  beforeEach(() => {
    LoginActions.visit()
  })

  it('should mask the password field value', () => {
    cy.get(LoginPage.passwordInput).should('have.attr', 'type', 'password')
  })

  it('should safely handle sql injection attempt', () => {
    LoginActions.fillEmail("' OR 1=1; --")
    LoginActions.fillPassword('password123')
    LoginActions.submit()

    cy.location('pathname').should('eq', '/')
    cy.contains('Email Usuário ou senha inválidos').should('be.visible')
  })

  it('should safely handle script injection', () => {
    cy.window().then((win) => {
      cy.stub(win, 'alert').as('windowAlert')

      LoginActions.fillEmail('<script>alert("xss")</script>@example.com')
      LoginActions.fillPassword('password123')
      LoginActions.submit()

      cy.get('@windowAlert').should('not.have.been.called')
    })

    cy.location('pathname').should('eq', '/')
    cy.contains('Email Usuário ou senha inválidos').should('be.visible')
  })
})
