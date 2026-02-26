Cypress.Commands.add('GoToPageForms',()=>{
    cy.visit('/',{ failOnStatusCode: false })
    cy.get('div h5')
        .eq(1)
        .should('contain.text','Forms')
        .click()
})

// Cypress.Commands.add('PageForms',()=>{
//     cy.contains('.header-text','Forms')
//     .should('be.visible')
//     .click()
// })

Cypress.Commands.add('GoToPracticeForm',()=>{
    // cy.get('.left-pannel')
    // .contains('li','Practice Form')
    // .should('be.visible')
    // .click()

    cy.get('.menu-list')
        .contains('Practice Form')
        .click()
})