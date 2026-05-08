import DashboardCampaignPage from '../pages/DashboardCampaignPage'

class DashboardCampaignActions {
  openCampaignSection() {
    cy.get(DashboardCampaignPage.mainMenuLink)
      .should('be.visible')
      .click()
  }

  clickCampaignMenuItem(label: string) {
    cy.contains(DashboardCampaignPage.campaignMenuLinks, label)
      .should('be.visible')
      .click()
  }

  verifyCampaignSectionTitle() {
    cy.contains(DashboardCampaignPage.campaignTitle, 'Campanha')
      .should('be.visible')
  }

  verifyCampaignMenuItem(label: string) {
    cy.contains(DashboardCampaignPage.campaignMenuLinks, label)
      .should('be.visible')
  }

  verifyCampaignMenuItemIsActive(label: string) {
    cy.contains(DashboardCampaignPage.campaignMenuLinks, label)
      .closest('li')
      .should('have.attr', 'aria-current', 'page')
      .should('have.class', 'bg-primary')
      .should('have.class', 'text-white')
  }
}

export default new DashboardCampaignActions()
