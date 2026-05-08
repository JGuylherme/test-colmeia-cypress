import LoginActions from '../../../support/actions/loginActions'
import DashboardCampaignActions from '../../../support/actions/dashboardCampaignActions'
import DatabasesActions from '../../../support/actions/databasesActions'

describe('Databases Regression', () => {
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

    it('should create a new database item and verify it appears in the table', () => {
        DatabasesActions.verifyPageLoaded()
        DatabasesActions.verifyEmptyTable()

        DatabasesActions.clickCreateButton()
        DatabasesActions.verifyModalAppears()

        cy.fixture('databases').then((dbData) => {
            DatabasesActions.fillDatabaseName(dbData.testDatabaseName)
            DatabasesActions.clickSaveButton()

            DatabasesActions.verifyDatabaseInTable(dbData.testDatabaseName, dbData.expectedDateFormat)
        })
    })

    it('should delete a database item and verify it is removed from the table', () => {
        DatabasesActions.clickCreateButton()
        DatabasesActions.verifyModalAppears()

        cy.fixture('databases').then((dbData) => {
            DatabasesActions.fillDatabaseName(dbData.toDeleteName)
            DatabasesActions.clickSaveButton()

            DatabasesActions.verifyDatabaseInTable(dbData.toDeleteName, dbData.expectedDateFormat)

            DatabasesActions.clickDeleteButton()

            DatabasesActions.verifyDatabaseNotInTable(dbData.toDeleteName)
        })
    })

    it('should add two items, search for one, verify only that one is shown, then clear search and verify both are shown', () => {
        DatabasesActions.clickCreateButton()
        DatabasesActions.verifyModalAppears()
        DatabasesActions.fillDatabaseName('test1')
        DatabasesActions.clickSaveButton()
        DatabasesActions.verifyDatabaseInTable('test1', '2026-05-08')

        DatabasesActions.clickCreateButton()
        DatabasesActions.verifyModalAppears()
        DatabasesActions.fillDatabaseName('test2')
        DatabasesActions.clickSaveButton()
        DatabasesActions.verifyDatabaseInTable('test2', '2026-05-08')

        DatabasesActions.fillSearchInput('test1')

        DatabasesActions.verifyDatabaseInTable('test1', '2026-05-08')
        DatabasesActions.verifyDatabaseNotInTable('test2')

        DatabasesActions.clearSearchInput()

        DatabasesActions.verifyDatabaseInTable('test1', '2026-05-08')
        DatabasesActions.verifyDatabaseInTable('test2', '2026-05-08')
    })
})