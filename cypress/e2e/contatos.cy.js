describe('Agenda de Contatos EBAC', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Inclui um novo contato', () => {
    const nomeJoao = `João da Silva ${Date.now()}`;
    cy.get('input[placeholder="Nome"]').type(nomeJoao);
    cy.get('input[placeholder="E-mail"]').type('joao@email.com');
    cy.get('input[placeholder="Telefone"]').type('11999998888');
    cy.get('button.adicionar').click();
    cy.contains('.contato', nomeJoao).should('exist');
  });

  it('Altera um contato existente', () => {
    const ts = Date.now();
    const nomeMariaOriginal = `Maria Oliveira ${ts}`;
    const nomeMariaEditada = `Maria Souza ${ts}`;
    cy.get('input[placeholder="Nome"]').type(nomeMariaOriginal);
    cy.get('input[placeholder="E-mail"]').type('maria@email.com');
    cy.get('input[placeholder="Telefone"]').type('11988887777');
    cy.get('button.adicionar').click();

    cy.contains('.contato', nomeMariaOriginal).find('button.edit').click();

    cy.get('input[placeholder="Nome"]').clear().type(nomeMariaEditada);
    cy.get('button.alterar').click();

    cy.contains('.contato', nomeMariaEditada).should('exist');
    cy.contains('.contato', nomeMariaOriginal).should('not.exist', { timeout: 10000 });
  });

  it('Remove um contato', () => {
    const nomeCarlos = `Carlos Teste ${Date.now()}`;
    cy.get('input[placeholder="Nome"]').type(nomeCarlos);
    cy.get('input[placeholder="E-mail"]').type('carlos@email.com');
    cy.get('input[placeholder="Telefone"]').type('11922221111');
    cy.get('button.adicionar').click();

    cy.contains('.contato', nomeCarlos).find('button.delete').click();

    cy.contains('.contato', nomeCarlos).should('not.exist', { timeout: 10000 });
  });
});
