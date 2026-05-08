import LoginActions from '../../../support/actions/loginActions'
import DashboardActions from '../../../support/actions/dashboardActions'

describe('Profile Smoke', () => {
  beforeEach(() => {
    LoginActions.visit()
  })

  it('should be able to open the profile menu after successful login', () => {
    LoginActions.loginFromFixture()

    cy.url().should('include', '/dashboard')
    DashboardActions.openProfileMenu()
    DashboardActions.getProfileMenu().should('be.visible')
  })
})
