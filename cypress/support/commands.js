import { locators } from '../e2e/web/login/locators.js';

const preencherEEnviar = (email, password) => {
  /* Sequência explícita (evita cadeia .type().get() em inputs diferentes no mesmo chain) */
  cy.get(locators.inputEmail).should('be.visible');
  cy.get(locators.inputEmail).clear({ force: true });
  cy.get(locators.inputEmail).type(email, { parseSpecialCharSequences: false });

  cy.get(locators.inputSenha).should('be.visible');
  cy.get(locators.inputSenha).clear({ force: true });
  cy.get(locators.inputSenha).type(password, { log: false, parseSpecialCharSequences: false });

  return cy.get(locators.botaoEntrar).should('be.visible').click();
};

/**
 * Preenche o formulário de login e envia.
 * @param {string | { email: string, password: string }} credenciais — chave em `cypress/fixtures/users.json` ou { email, password }
 */
Cypress.Commands.add('realizarLogin', (credenciais = 'valido') => {
  if (typeof credenciais === 'string') {
    return cy.fixture('users').then((u) => {
      const c = u[credenciais];
      if (!c) {
        throw new Error(`users.json: chave "${credenciais}" não encontrada`);
      }
      return preencherEEnviar(c.email, c.password);
    });
  }

  return preencherEEnviar(credenciais.email, credenciais.password);
});
