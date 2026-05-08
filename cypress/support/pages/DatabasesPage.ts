class DatabasesPage {
  pageTitle = 'h2'
  createButton = 'button[routerlink=""]'
  searchInput = 'div.flex.items-center input[type="search"]'
  refreshButton = 'button:has(svg path[d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"])'
  archiveToggleButton = 'button:has(svg.text-red-300)'
  table = 'table'
  tableRows = 'tbody tr'
  tableCells = 'tbody tr td'
  modal = 'div.fixed.inset-0'
  modalTitle = 'h2'
  modalInput = 'input[type="text"]'
  saveButton = 'button[routerlink=""]'
  deleteButton = 'button[title="Apagar"]'
  archiveButton = 'button[title="Arquivar"]'
  archivedSection = 'h3'
  archivedTable = 'table'
  archivedRows = 'tbody tr'
}

export default new DatabasesPage()