/// <reference types="cypress" />

describe("Agenda de Contatos - Fluxo Inclusão/Alteração e Exclusão", () => {
  
  const gerarDados = () => {
    const s = Date.now();
    return {
      nome: `User ${s}`,
      email: `test${s}@ebac.com`,
      tel: "11988887777",
      novoNome: `Editado ${s}`
    };
  };

  let contatoGlobal = gerarDados();

  beforeEach(() => {
    cy.on('uncaught:exception', () => false);
    cy.visit("https://ebac-agenda-contatos-tan.vercel.app/");
    cy.get('form', { timeout: 30000 }).should('be.visible');
  });

  it("1. Inclusão e Alteração: Deve criar um contato e editá-lo em seguida", () => {
    cy.get('input[type="text"]').type(contatoGlobal.nome);
    cy.get('input[type="email"]').type(contatoGlobal.email);
    cy.get('input[type="tel"]').type(contatoGlobal.tel);
    cy.get(".adicionar").click();
    cy.contains(contatoGlobal.email, { timeout: 30000 }).should("be.visible");

    cy.contains(contatoGlobal.email).closest(".contato").find(".edit").click();
    cy.get('input[type="text"]').clear().type(contatoGlobal.novoNome);
    cy.get(".alterar").click();

    cy.contains(contatoGlobal.novoNome, { timeout: 30000 }).should("be.visible");
    cy.get(".alterar").should("not.exist");
  });

  it("2. Exclusão: Deve remover o contato que foi editado", () => {
    cy.contains(contatoGlobal.novoNome, { timeout: 30000 })
      .closest(".contato")
      .find(".delete")
      .click({ force: true });

    cy.contains(contatoGlobal.novoNome, { timeout: 20000 }).should("not.exist");
  });
});