// Sem `require('cypress')` — evita erro se `node_modules` ainda não existir (rode `npm install` no projeto).
module.exports = {
  e2e: {
    baseUrl: 'https://front.serverest.dev',
    // cypress/e2e/web/** — interface; cypress/e2e/api/** — cy.request (Swagger: https://serverest.dev/?lang=pt-BR#/)
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js',
    video: true,
    screenshotOnRunFailure: true
  }
};
