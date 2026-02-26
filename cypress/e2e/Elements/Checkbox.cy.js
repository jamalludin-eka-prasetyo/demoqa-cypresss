describe('This Page is For Checkbox',()=>{
    beforeEach(()=>{
        cy.PageElements() 
    })

    context('Tab Checkbox',()=>{
        beforeEach(()=>{
            cy.get('.element-list.collapse.show > .menu-list > #item-1 > .text')
            .should('contain','Check Box')
            .and('be.visible')
            .click()
        })

        it('Correct Url',()=>{
            cy.get('.text-center')
            .should('contain','Check Box')
            .and('be.visible')

            cy.url().should('contain','/checkbox')
        })

        it('Checkbox is not yet checked',()=>{
            cy.get('.rct-icon-uncheck')
            .should('not.be.checked')
        })

        it('Checked Home Checkbox and Expand Icon Close',()=>{
            cy.get('.rct-icon-uncheck')
            .click()

            cy.get('.rct-icon-expand-all')
            .click()
            
            cy.get('.rct-icon-check')
            .should('be.visible')
            .and('have.length', 17)

            cy.get('#result')
            .should('be.visible')
            .and('have.attr', 'class')
            .and('include', 'display-result')
        })

        it('Clicked HOME',()=>{
            cy.get('.rct-title')
            .should('contain','Home')
            .and('be.visible')
            .click()

            cy.get('#result')
            .should('be.visible')
            .and('have.attr', 'class')
            .and('include', 'display-result')
        })

        it('Expand Checkbox',()=>{
            cy.get('.rct-icon-expand-close').click()

            cy.get('.rct-icon-expand-close')
            .should('have.length', 3)
        })

        it('Single Check Office > Private',()=>{
            cy.get('.rct-node-parent')
            .first()
            .find('button[title="Toggle"]')
            .click()

            cy.contains('.rct-node','Documents')
            .find('button[title="Toggle"]')
            .click()

            cy.contains('.rct-node','Office')
            .find('button[title="Toggle"]')
            .click()

            cy.contains('.rct-node','Private')
            .find('.rct-icon-uncheck')
            .click()

            cy.get('#result .text-success')
            .should('be.visible')
            .and('contain.text','private')
        })


        it('Multiple Check Workspace > React & Angular',()=>{
            cy.get('.rct-node-parent')
            .first()
            .find('button[title="Toggle"]')
            .click()

            cy.contains('.rct-node','Documents')
            .find('button[class *= "rct-collapse-btn"]')
            .click()

            cy.contains('.rct-node','WorkSpace')
            .find('button[class *= rct-collapse]')
            .click()

            
            cy.contains('.rct-node','React')
            .find('.rct-icon-uncheck')
            .click()

            cy.contains('.rct-node','Angular')
            .find('.rct-icon-uncheck')
            .click()

            cy.get('#result .text-success').should(($el)=> {
                expect($el).to.be.visible
                expect($el).to.contain('react')
                expect($el).to.contain('angular')
            })


        })
    })
})
