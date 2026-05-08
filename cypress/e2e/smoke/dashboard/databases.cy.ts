import LoginActions from '../../../support/actions/loginActions'
import DashboardCampaignActions from '../../../support/actions/dashboardCampaignActions'
import DatabasesActions from '../../../support/actions/databasesActions'

describe('Databases Smoke', () => {
  beforeEach(() => {
    LoginActions.visit()
    LoginActions.loginFromFixture()
    cy.location('pathname').should('include', '/dashboard')

    cy.fixture('dashboard').then((dashboardData) => {
      DashboardCampaignActions.openCampaignSection()
      cy.location('pathname').should('include', dashboardData.campaignRoute)

      DashboardCampaignActions.clickCampaignMenuItem('Bancos de dados')
      cy.location('pathname').should('include', '/dashboard/campanha/bancos-de-dados')
    })
  })


  it('should archive a database item and verify it appears in archived section', () => {
    DatabasesActions.clickCreateButton()
    DatabasesActions.verifyModalAppears()

    cy.fixture('databases').then((dbData) => {
      DatabasesActions.fillDatabaseName(dbData.toArchiveName)
      DatabasesActions.clickSaveButton()

      DatabasesActions.verifyDatabaseInTable(dbData.toArchiveName, dbData.expectedDateFormat)

      DatabasesActions.clickArchiveButton()

      DatabasesActions.verifyDatabaseNotInTable(dbData.toArchiveName)

      DatabasesActions.clickArchiveToggleButton()

      DatabasesActions.verifyArchivedSectionVisible()
      DatabasesActions.verifyDatabaseInArchivedTable(dbData.toArchiveName, dbData.expectedDateFormat)
    })
  })

  it('should add two items, click refresh button, and verify items are still in the table', () => {
    DatabasesActions.clickCreateButton()
    DatabasesActions.verifyModalAppears()
    DatabasesActions.fillDatabaseName('Refresh Test 1')
    DatabasesActions.clickSaveButton()
    DatabasesActions.verifyDatabaseInTable('Refresh Test 1', '2026-05-08')

    DatabasesActions.clickCreateButton()
    DatabasesActions.verifyModalAppears()
    DatabasesActions.fillDatabaseName('Refresh Test 2')
    DatabasesActions.clickSaveButton()
    DatabasesActions.verifyDatabaseInTable('Refresh Test 2', '2026-05-08')

    DatabasesActions.clickRefreshButton()

    DatabasesActions.verifyDatabaseInTable('Refresh Test 1', '2026-05-08')
    DatabasesActions.verifyDatabaseInTable('Refresh Test 2', '2026-05-08')
  })
})