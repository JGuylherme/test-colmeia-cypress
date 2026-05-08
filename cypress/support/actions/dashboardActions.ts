import DashboardPage from '../pages/DashboardPage'

class DashboardActions {
  openProfileMenu() {
    cy.contains('button', /Candidato/)
      .should('be.visible')
      .should('not.be.disabled')
      .click()
  }

  getProfileMenu() {
    return cy.get(DashboardPage.profileMenu).filter(':visible')
  }
}

export default new DashboardActions()
