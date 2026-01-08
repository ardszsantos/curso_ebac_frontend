// ***********************************************
// Custom commands for the contact agenda application
// ***********************************************

Cypress.Commands.add('addContact', (name, phone, email) => {
  cy.get('input[placeholder*="Nome"]').clear().type(name)
  cy.get('input[placeholder*="Telefone"]').clear().type(phone)
  cy.get('input[placeholder*="E-mail"]').clear().type(email)
  cy.contains('button', 'Adicionar').click()
})
