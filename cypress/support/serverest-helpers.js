
export const API_BASE = 'https://serverest.dev';


export const garantirUsuarioValido = () => {
  cy.fixture('users').then((users) => {
    const { email, password } = users.valido;
    cy.request({
      method: 'POST',
      url: `${API_BASE}/usuarios`,
      body: {
        nome: 'Usuario E2E Cypress',
        email,
        password,
        administrador: 'false',
      },
      failOnStatusCode: false,
    });
  });
};
