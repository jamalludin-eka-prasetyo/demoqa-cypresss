// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })


Cypress.Commands.add('PageElements',()=>{
    cy.visit('/',{ failOnStatusCode: false })
    cy.get('div h5')
        .eq(0)
        .should('contain.text','Elements')
        .click()
})

Cypress.Commands.add('GoToPageWebTables',()=>{
    cy.contains('#item-3','Web Tables')
    .should('be.visible')
    .click()
})

Cypress.Commands.add('addSomeDataInWebTables',(dataForm)=>{
    cy.get('#addNewRecordButton').click()
    
    Object.keys(dataForm).forEach((keySelector)=>{
        cy.get(keySelector).type(dataForm[keySelector])
    })
    
    cy.get('#submit').click()
})

Cypress.Commands.add('GoToPageTextBox',()=>{
    cy.contains('#item-0','Text Box')
    .should('be.visible')
    .click()
})

Cypress.Commands.add('GoToPageButtons',()=>{
    cy.contains('#item-4','Buttons')
    .should('be.visible')
    .click()
})

Cypress.Commands.add('GoToPageLink',()=>{
    cy.contains('#item-5','Links')
    .should('be.visible')
    .click()
})

Cypress.Commands.add('GoToPageBrokenLinksAndBrokenImage',()=>{
    cy.contains('#item-6','Broken Links - Images')
    .should('be.visible')
    .click()
})

Cypress.Commands.add('GoToPageUploadandDownload',()=>{
    cy.contains('#item-7','Upload and Download')
    .should('be.visible')
    .click()
})

Cypress.Commands.add('GoToPageDynamicProperties',()=>{
    cy.contains('#item-8','Dynamic Properties')
    .should('be.visible')
    .click()
})

