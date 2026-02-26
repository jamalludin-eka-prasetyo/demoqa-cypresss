describe('This is Page for Buttons',()=>{
    beforeEach(()=>{
        cy.PageElements()
        cy.GoToPageButtons()
    })

    context('Go to Page Buttons',()=>{
        it('Should be correct url',()=>{
        cy.url().should('include','/buttons')
        })

        it('Should have h1 Buttons',()=>{
            cy.contains('.text-center','Buttons')
            .should('be.visible')
        })

        it('Should Have 3 Buttons',()=>{
            cy.get('.btn.btn-primary')
            .should('be.visible')
            .and('have.length', 3)
        })
    })

    context('Double Click Button',()=>{
        it('Double Click',()=>{
            cy.get('button#doubleClickBtn').dblclick()
            
            cy.contains('#doubleClickMessage','You have done a double click')
            .should('be.visible')
        })
    })

    context('Right Click Button',()=>{
        it('Right Click',()=>{
            cy.get('#rightClickBtn').rightclick()
            
            cy.contains('#rightClickMessage','You have done a right click')
            .should('be.visible')
        })
    })

    context('Dynamic Click Button',()=>{
        it('Dynamic Click',()=>{
            cy.contains('button',/^Click Me$/)
            .click()
            
            cy.contains('#dynamicClickMessage','You have done a dynamic click')
            .should('be.visible')
        })
    })
    
    context('Click All Buttons',()=>{
        it('Click All Buttons',()=>{
            cy.get('#doubleClickBtn').dblclick()

            cy.get('#rightClickBtn').rightclick()

            cy.contains('button',/^Click Me$/)
            .click()
            
            cy.contains('#doubleClickMessage','You have done a double click')
            .should('be.visible')

            cy.contains('#rightClickMessage','You have done a right click')
            .should('be.visible')

            cy.contains('#dynamicClickMessage','You have done a dynamic click')
            .should('be.visible')
        })
    })
})