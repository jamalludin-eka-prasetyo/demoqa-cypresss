// import '../../support/commands_Forms'
import dataUsers from '../../fixtures/Practice_Form/dataUser.json'

describe('This Page is for Practice Form',()=>{
    beforeEach(()=>{
        cy.GoToPageForms()
        // cy.PageForms()
        cy.GoToPracticeForm()
    })


    it('Should Have a Form Registration',()=>{
        cy.get('form[id="userForm"]',{timeout: 20000}).should('be.visible')
    })
    
    it('Should Have Correct Url',()=>{
        cy.url().should('include','/automation-practice-form')
    })

    it('Should have H1',()=>{
        cy.contains('.text-center','Practice Form').should('be.visible')
    })

    it('Should Have a Text Form Registration Student',()=>{
        cy.contains('h5',/Student Registration Form/i).should('be.visible')
    })

    context('Handling Form',()=>{
        it('Adding Data to Form Manually',()=>{
            cy.get('#firstName')
            .type('John')

            cy.get('#lastName')
            .type('Doe')

            cy.get('#userEmail')
            .type('john_doe@mailnesia.com')

            cy.get('[value="Male"]')
            .click({force : true})

            cy.get('#userNumber')
            .type('1231231111')

            cy.get('#dateOfBirthInput')
            .type('12 Jan 2026{enter}')

            cy.get('body').type('{esc}')

            cy.get('#subjectsInput')
            .type('Maths{enter}')
            .type('English{enter}')

            cy.contains('label','Sports')
            .click()

            cy.get('#uploadPicture').selectFile('cypress/test_data/Test_Upload.txt')

            cy.get('#currentAddress')
            .type('jl jl aja dulu')

            cy.get('#state').click()
            cy.get('input#react-select-3-input').type('Haryana{enter}')

            cy.get('#city').should('not.have.class', 'css-1wa3jt0-placeholder').click()
            cy.get('#city').click()
            cy.get('input#react-select-4-input').type('Karnal{enter}')

            cy.get('button#submit').scrollIntoView().click({force:true})

            cy.get('.modal-content').should('be.visible')

            cy.get('body').type('{esc}')
        })
    })

    context.only('Handling Form Using Dynamic Data',()=>{  
        dataUsers.forEach((user)=>{
            it(`Add Data ${user.firstName} dengan scenario ${user.scenario}`,()=>{
                cy.get('#firstName').type(user.firstName)
                cy.get('#lastName').type(user.lastName)
                cy.get('#userEmail').type(user.email)

                cy.get(`[value="${user.gender}"]`).click({force : true})
                
                cy.get('#userNumber').type(user.mobile)
                
                cy.get('#dateOfBirthInput').type(`${user.dob}{enter}`)

                // cy.get('#subjectsInput').type(`${user.subjects}{enter}`)

                user.subjects.forEach((subject) => {
                    cy.get('#subjectsInput').type(subject)
                    cy.get('.subjects-auto-complete__menu') // Menunggu dropdown muncul
                    .contains(subject)
                    .click()
                })

                user.hobbies.forEach((hobby)=>{
                    cy.contains('label',hobby).click()
                })
                cy.get('#uploadPicture').selectFile(user.picture)
                cy.get('#currentAddress').type(user.address)

                if(user.state){
                    cy.get('#state').click().find('input').type(`${user.state}{enter}`,{force:true})

                    cy.get('#city').click().find('input').type(`${user.city}{enter}`,{force:true})
                }

                cy.get('button#submit').scrollIntoView().click({force:true})
                cy.wait(10000)



                //validation
                if(user.scenario.toLowerCase().includes('Valid Data')){
                    cy.get('.modal-content').should('be.visible')
                    
                    cy.get('.table-responsive').within(()=>{
                        cy.contains('td','Student Name').next().should('have.text',`${user.firstName} ${user.lastName}`)
                        cy.contains('td','Student Email').next().should('have.text',`${user.email}`)
                        cy.contains('td','Mobile').next().should('have.text',`${user.mobile}`)
                        cy.contains('td','Address').next().should('have.text',`${user.address}`)
                        cy.contains('td','State and City').next().should('have.text',`${user.state} ${user.city}`)
                        cy.contains('td','Gender').next().should('have.text',user.gender)

                        user.gender.forEach((gender)=>{
                            cy.get('.table-responsive').should('contain', gender)
                        })

                        user.subjects.forEach((subject)=>{
                            cy.get('.table-responsive').should('contain', subject)
                        })

                        user.hobbies.forEach((hobby)=>{
                            cy.get('.table-responsive').should('contain', hobby)
                        })
                    })
                    
                    cy.get('body').type('{esc}')

                } else if(user.scenario.toLowerCase().includes('Wrong Email Format')){
                    cy.get('#userEmail').should('have.css','border-color','rgb(220, 53, 69)')
                } else if(user.scenario.toLowerCase().includes('Mobile Number Too Short')){
                    cy.get('#userNumber').should('have.css','border-color','rgb(220, 53, 69)')
                } else if(user.scenario.toLowerCase().includes('Empty Required Fields')){
                    cy.get('#firstName').should('have.css','border-color','rgb(220, 53, 69)')
                    cy.get('#lastName').should('have.css','border-color','rgb(220, 53, 69)')
                    cy.get('#userNumber').should('have.css','border-color','rgb(220, 53, 69)')
                }
            })

        })
    })

})