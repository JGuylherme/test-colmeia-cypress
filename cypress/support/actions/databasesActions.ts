import DatabasesPage from '../pages/DatabasesPage'

class DatabasesActions {
  verifyPageLoaded() {
    cy.contains(DatabasesPage.pageTitle, 'Bancos de dados').should('be.visible')
  }

  verifyEmptyTable() {
    cy.contains('Nenhum banco de dados encontrado').should('be.visible')
  }

  clickCreateButton() {
    cy.get(DatabasesPage.createButton).contains('Criar').click()
  }

  verifyModalAppears() {
    cy.get(DatabasesPage.modal).should('be.visible')
    cy.contains(DatabasesPage.modalTitle, 'Adicionar novo item').should('be.visible')
  }

  fillDatabaseName(name: string) {
    cy.get(DatabasesPage.modalInput).clear().type(name)
  }

  clickSaveButton() {
    cy.get(DatabasesPage.saveButton).contains('Salvar').click()
  }

  verifyDatabaseInTable(name: string, date: string) {
    cy.get(DatabasesPage.tableRows).should('have.length.greaterThan', 0)
    cy.contains(DatabasesPage.tableCells, name).should('be.visible')
    cy.contains(DatabasesPage.tableCells, date).should('be.visible')
  }

  verifyDatabaseNotInTable(name: string) {
    cy.contains(DatabasesPage.tableCells, name).should('not.exist')
  }

  clickDeleteButton() {
    cy.get(DatabasesPage.deleteButton).first().click()
  }

  clickArchiveButton() {
    cy.get(DatabasesPage.archiveButton).first().click()
  }

  fillSearchInput(text: string) {
    cy.get(DatabasesPage.searchInput).clear().type(text)
  }

  clearSearchInput() {
    cy.get(DatabasesPage.searchInput).clear()
  }

  clickRefreshButton() {
    cy.get(DatabasesPage.refreshButton).click()
  }

  clickArchiveToggleButton() {
    cy.get(DatabasesPage.archiveToggleButton).click()
  }

  verifyArchivedSectionVisible() {
    cy.contains(DatabasesPage.archivedSection, 'Itens Arquivados').should('be.visible')
  }

  verifyDatabaseInArchivedTable(name: string, date: string) {
    cy.get(DatabasesPage.archivedRows).should('have.length.greaterThan', 0)
    cy.contains(DatabasesPage.archivedTable + ' ' + DatabasesPage.tableCells, name).should('be.visible')
    cy.contains(DatabasesPage.archivedTable + ' ' + DatabasesPage.tableCells, date).should('be.visible')
  }
}

export default new DatabasesActions()