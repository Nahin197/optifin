import './commands'
import 'cypress-xpath'
import 'allure-cypress'

// Ignore OrangeHRM's known unhandled rejection when in-flight dashboard API
// requests return 401 right as the user logs out. Other errors still fail tests.
Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes("Cannot read properties of undefined (reading 'response')")) {
    return false
  }
})
