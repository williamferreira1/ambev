import { API_BASE, garantirUsuarioValido } from '../../../support/serverest-helpers.js';


describe('Login  API ServeRest', () => {
  before(() => {
    garantirUsuarioValido();
  });

  it('deve retornar 200 em GET usuarios com corpo no formato da documentação', () => {
    cy.request({
      method: 'GET',
      url: `${API_BASE}/usuarios`,
    }).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property('usuarios');
      expect(res.body.usuarios).to.be.an('array');
    });
  });

  it('deve retornar 200 em POST login com token ao enviar credenciais válidas', () => {
    cy.fixture('users').then(({ valido }) => {
      cy.request({
        method: 'POST',
        url: `${API_BASE}/login`,
        body: {
          email: valido.email,
          password: valido.password,
        },
      }).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body).to.have.property('authorization');
        expect(res.body.authorization).to.be.a('string').and.not.be.empty;
        expect(res.body).to.have.property('message');
      });
    });
  });

  it('deve retornar erro em POST login ao enviar credenciais inválidas', () => {
    cy.fixture('users').then(({ senhaIncorreta }) => {
      cy.request({
        method: 'POST',
        url: `${API_BASE}/login`,
        body: {
          email: senhaIncorreta.email,
          password: senhaIncorreta.password,
        },
        failOnStatusCode: false,
      }).then((res) => {
        expect(res.status).to.be.oneOf([400, 401]);
        expect(res.body).to.be.an('object');
      });
    });
  });
});
