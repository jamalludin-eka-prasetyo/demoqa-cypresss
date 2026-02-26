describe('This is Page of Elements',()=>{
    beforeEach(()=>{
        cy.PageElements()        
    })


    it('Url is correct',()=>{
        cy.url().should('include','/elements')
    })

    context('Sidebar',()=>{
        it('It sidebar should have 6 element-group',()=>{
            cy.get('.left-pannel > .accordion > .element-group')
            .should('be.visible')
            .and('have.length',6)
        })
    })

    context('Sidebar Elements',()=>{
        it('Li Items should have 9 items',()=>{
            cy.get('.element-list.collapse.show > .menu-list > li.btn.btn-light')
            .should('have.length',9)
            .and('be.visible')
        })
    })

    context.only('Tab Text Box', ()=> {
        beforeEach(()=>{
            cy.GoToPageTextBox()
        })

        it('Should have header H1', ()=>{
            cy.contains('.text-center','Text Box').should('be.visible')
            cy.url().should('include','/text-box')
        })

        it('Form Text Box should be visible',()=>{
            cy.get('#userForm')
            .should('be.visible')
        })

        it('Form must be empty',()=>{
            //First Name
            cy.get('#userName')
            .should('have.value', '')
            .and('have.attr', 'placeholder', 'Full Name')

            //Email
            cy.get('#userEmail')
            .should('have.value', '')
            .and('have.attr', 'placeholder', 'name@example.com')

            //Current Address
            cy.get('#currentAddress')
            .should('have.value', '')
            .and('have.attr', 'placeholder', 'Current Address')

            //Permanent Address
            cy.get('#permanentAddress')
            .should('have.value', '')
            .and('have.attr', 'class', 'form-control')
        })

        it('Fullfill Form',()=>{
            cy.get('#userName')
            .type('John Doe')

            cy.get('#userEmail')
            .type('JohnDoee@gamil.com')

            //Current Address
            cy.get('#currentAddress')
            .type('John Doe"l 2123')
            //Permanent Address
            cy.get('#permanentAddress')
            .type('John Doe"l 2123')

            cy.get('#submit').click()

            cy.get('#output')
            .should('be.visible')
        })


        it('Fullfill Form failed cause email doesn\'t correct ',()=>{
            cy.get('#userName')
            .type('John Doe')

            cy.get('#userEmail')
            .type('JohnDoeegamil.com')

            //Current Address
            cy.get('#currentAddress')
            .type('John Doe"l 2123')
            //Permanent Address
            cy.get('#permanentAddress')
            .type('John Doe"l 2123')

            cy.get('#submit').click()

            cy.get('#userEmail')
            .should('have.attr', 'class')
            .and('include', 'field-error')

        })
    })
})

