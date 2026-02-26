describe('This Page is for Radio Button Tab',()=>{
    beforeEach(()=>{
        cy.PageElements() 
    })
    
    context('Go to Tab Radio-Button',()=>{
        beforeEach(()=>{
            cy.get('.element-list.collapse.show > .menu-list > #item-2 > .text')
            .should('contain','Radio Button')
            .and('be.visible')
            .click()
        })

            it('The url is correct to /radio-button',()=>{
                cy.url()
                .should('contain','/radio-button')
            
                // cy.get('h1.text-center')
                // .should('be.visible')
                // .and('contain','Radio Button')

                cy.contains('h1','Radio Button')
                .should('be.visible')
            })

            it('There is question "Do You Like This Site?" ',()=>{
                cy.contains('.mb-3','Do you like the site?', {matchCase : false})
                .should('be.visible')
            })

            it('There is 2 active Radio-Button',()=>{
                cy.get('input[type="radio"]:not(:disabled)')
                .should('have.length',2)
            })

            it('The Radio Button only have 1 button disable',()=>{
                cy.get('input[type="radio"]:disabled')
                .should('be.disabled')
            })

            it('Radio-Button 1 should have value "Yes" ',()=>{
                cy.contains('.custom-control-label','Yes')
                .should('be.visible')
            })

            it('Radio-Button 2 should have value "Impressive" ',()=>{
                cy.contains('.custom-control-label','Impressive')
                .should('be.visible')
            })
        
            it('Radio-Button 3 should have value "No" ',()=>{
                cy.contains('.custom-control-label','No')
                .should('be.visible')
            })

            it('Check Radio-Button with Value "Yes" ',()=>{
                cy.get('#yesRadio')
                .check({force: true})
                .should('be.checked')

                cy.contains('.text-success','Yes')
                .should('be.visible')
            })

            it('Check Radio-Button with Value "impressive" ',()=>{
                cy.get('#impressiveRadio')
                .check({force: true})
                .should('be.checked')

                cy.contains('.text-success','Impressive')
                .should('be.visible')
            })

            it('Radio-Button is cannot selected more than 1',()=>{
                cy.get('#yesRadio')
                .check({force: true})
                .should('be.checked')

                cy.contains('.text-success','Yes')
                .should('be.visible')

                cy.get('#impressiveRadio')
                .check({force: true})
                .should('be.checked')

                cy.contains('.text-success','Impressive')
                .should('be.visible')

                cy.get('#yesRadio')
                .should('not.be.checked')
            })

    })
})