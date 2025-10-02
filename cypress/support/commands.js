Cypress.Commands.add('adicionarContato', (nome, email, telefone) => {
  cy.get('input[placeholder="Nome"]').clear().type(nome);
  cy.get('input[placeholder="E-mail"]').clear().type(email);
  cy.get('input[placeholder="Telefone"]').clear().type(telefone);
  cy.get('button.adicionar').click();
  cy.contains('.contato', nome, { timeout: 15000 }).should('exist');
});

Cypress.Commands.add('editarContato', (nomeAntigo, nomeNovo, email, telefone) => {
  cy.contains('.contato', nomeAntigo).scrollIntoView().should('exist');
  cy.contains('.contato', nomeAntigo).find('button.edit').click();

  cy.get('input[placeholder="Nome"]').clear().type(nomeNovo);
  cy.get('input[placeholder="E-mail"]').clear().type(email);
  cy.get('input[placeholder="Telefone"]').clear().type(telefone);
  cy.get('button.alterar').click();

  cy.contains('.contato', nomeNovo, { timeout: 15000 }).should('exist');
  cy.contains('.contato', nomeAntigo).should('not.exist', { timeout: 15000 });
});

Cypress.Commands.add('removerContato', (nome) => {
  cy.contains('.contato', nome).scrollIntoView().should('exist');
  cy.contains('.contato', nome).find('button.delete').click();

  cy.contains('.contato', nome, { timeout: 15000 }).should('not.exist');
});
