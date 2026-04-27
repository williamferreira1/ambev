import { locators } from './locators.js';
import { garantirUsuarioValido } from '../../../support/serverest-helpers.js';


describe('Login WEB ServeRest', () => {
  before(() => {
    garantirUsuarioValido();
  });

  beforeEach(() => {
    cy.visit('/login');
  });

  it('deve exibir a página de login e os campos principais', () => {
    cy.url().should('include', '/login');
    cy.get(locators.tituloLogin).should('contain', 'Login');
    cy.get(locators.inputEmail).should('be.visible');
    cy.get(locators.inputSenha).should('be.visible');
    cy.get(locators.botaoEntrar).should('be.visible');
  });

  it('deve autenticar com credenciais válidas e sair de /login', () => {
    cy.intercept('POST', '**/login').as('postLogin');
    cy.intercept('GET', '**/usuarios*').as('getUsuarios');

    cy.realizarLogin('valido');

    cy.wait('@postLogin', { timeout: 60000 }).its('response.statusCode').should('eq', 200);
    cy.wait('@getUsuarios', { timeout: 60000 }).its('response.statusCode').should('eq', 200);

    cy.location('pathname', { timeout: 60000 }).should(
      'satisfy',
      (p) => p === '/home' || p === '/admin/home',
    );

    cy.wait(5000);
  });

  it('deve exibir alerta ao enviar credenciais inválidas', () => {
    cy.intercept('POST', '**/login').as('postLoginFalha');

    cy.realizarLogin('senhaIncorreta');

    cy.wait('@postLoginFalha', { timeout: 60000 }).then((inter) => {
      expect(inter.response.statusCode).to.be.oneOf([400, 401]);
    });

    cy.url().should('include', '/login');

    cy.get(locators.alertaErro, { timeout: 25000 })
      .filter(':visible')
      .should('have.length.at.least', 1);
  });
});
