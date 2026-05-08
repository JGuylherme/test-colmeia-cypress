import LoginActions from '../../../support/actions/loginActions'
import DashboardCampaignActions from '../../../support/actions/dashboardCampaignActions'

describe('Dashboard Campaign Regression', () => {
  beforeEach(() => {
    LoginActions.visit()
  })

  it('should open the main campaign menu after successful login', () => {
    LoginActions.loginFromFixture()

    cy.location('pathname').should('include', '/dashboard')

    cy.fixture('dashboard').then((data) => {
      DashboardCampaignActions.openCampaignSection()

      cy.location('pathname').should('include', data.campaignRoute)
      DashboardCampaignActions.verifyCampaignSectionTitle()

      data.campaignItems.forEach((item: { label: string, path: string }) => {
        DashboardCampaignActions.verifyCampaignMenuItem(item.label)
      })
    })
  })

  it('should navigate to each campaign submenu and highlight the selected item', () => {
    LoginActions.loginFromFixture()

    cy.location('pathname').should('include', '/dashboard')

    cy.fixture('dashboard').then((data) => {
      DashboardCampaignActions.openCampaignSection()
      cy.location('pathname').should('include', data.campaignRoute)

      data.campaignItems.forEach((item: { label: string, path: string }) => {
        DashboardCampaignActions.clickCampaignMenuItem(item.label)

        cy.location('href').should('include', item.path)
        DashboardCampaignActions.verifyCampaignMenuItemIsActive(item.label)
      })
    })
  })
})
