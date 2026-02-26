import apiLinks from '../../fixtures/apiLinks.json'

describe('This Page is for Links',()=>{
    beforeEach(()=>{
        cy.PageElements()
        cy.GoToPageLink()
    })

    context('Page Link',()=>{
        it('Should go to correct url',()=>{
            cy.url().should('include','/links')
        })

        it('Must have H1 "Links"',()=>{
            cy.contains('.text-center','Links')
            .should('be.visible')
        })

        it('Should have 9 links',()=>{
            cy.get('#linkWrapper').within(()=>{
                cy.get('p > a')
                .should('have.length',9)
            })
        })
    })

    context('Clicking Links Open a New Page',()=>{
        it('Link \'Home\' ',()=>{
            cy.get('#simpleLink')
            .invoke('removeAttr','target')
            .click()

            cy.url().should('include','https://demoqa.com')
        })

        it('Link "HomeX6szy"',()=>{
            cy.get('#dynamicLink')
            .invoke('removeAttr', 'target')
            .click()

            cy.url().should('include','https://demoqa.com/')
        })
    })

    context('Clicking Link Send an API Call',()=>{
        it('Clicking Link Created (Manually)',()=>{
            cy.get('#created')
            .click()

            cy.get('#linkResponse')
            .should('be.visible')
            .and('contain','Link has responded with staus')
            .and('contain','201')
            .and('contain',' and status text ')
            .and('contain','Created')
        })

        apiLinks.forEach((al)=>{
            it(`Clicking Link API using Data Driven Testing with data; ${al.id} `,()=>{
                cy.get(al.id).click()
                

                cy.get('#linkResponse')
                .should('be.visible')
                .and('contain', al.status)
                .and('contain', al.statusText)
            })
        })

    })
})