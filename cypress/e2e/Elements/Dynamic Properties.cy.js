describe('This Page is for Dynamic Properties',()=>{
    beforeEach(()=>{
        cy.PageElements()
        cy.GoToPageDynamicProperties()
    })
    it('Should goto a correcct url',()=>{
        cy.url().should('include','/dynamic-properties')
    })

    it('Should have h1 contains Dynamic Properties',()=>{
        cy.contains('.text-center','Dynamic Properties').should('be.visible')
    })


    context('This is Element Test',()=>{
        it('Text have a random id',()=>{
            cy.contains('p','This text has random Id')
            .should('be.visible')
        })
    })
})