import users from '../../fixtures/dataUsers.json'
import dataAwal from '../../fixtures/dataAwal.json'

describe('This Page is for Web Tables',()=>{
    beforeEach(()=>{
        cy.PageElements()
    })


    context('Go To Tab Web Tables',()=>{
        beforeEach(()=>{
            cy.GoToPageWebTables()
        })
        
        it('It is a correct URL',()=>{
            cy.url()
            .should('contain','/webtables')
        
            cy.contains('.text-center', 'Web Tables')
            .should('be.visible')
        })

        it('Should Have a Button ADD',()=>{
            cy.get('#addNewRecordButton')
            .should('be.visible')
        })

        it('Should Have a Search Box',()=>{
            cy.get('#searchBox')
            .should('be.visible')
            .and('have.attr','placeholder', 'Type to search')
        })

        it('Should have a form',()=>{
            cy.get('.ReactTable')
            .should('be.visible')
        })

        it('Should have 7 Header',()=>{
            cy.get('div[role="columnheader"]')
            .should('have.length',7)
        })

        it('Row-Group should following rows per page',()=>{
            cy.get('select')
            .select('10 rows')
            .should('have.value', '10')
            
            cy.get('.rt-tr-group')
            .should('be.visible')
            .and('have.length',10)
        })

        const rows = [ '5','10','20','25','50','100']
        rows.forEach((rowsValue)=>{
            it(`Select Rows with ${rowsValue} rows`,()=>{
                cy.get('select')
                .select(`${rowsValue} rows`)
                .should('have.value', `${rowsValue}`)

                cy.get('.rt-tr-group')
                .should('be.visible')
                .and('have.length',Number(rowsValue))
            })
        })
        

        it('Check Data\'s ',()=>{
            let jumlahData = 0
            let kolomKosong = 0

            cy.get('.rt-tr-group').each(($el)=>{
                const text = $el.text().trim()
                if (text.length > 0) {
                    jumlahData++
                } else {
                    kolomKosong++
                }
            }).then(()=>{
                cy.log(`Data ada isinya sebanyak: ${jumlahData}`)
                cy.log(`Data kosong sebanyak: ${kolomKosong}`)
            })
        })
    })

        context('Add data with simple version',()=>{
            // const dataForm = {
            //     '#firstName' : 'Johnnatan',
            //     '#lastName' : 'Doel',
            //     '#userEmail': 'Johnnatan_Doel@gmail.com',
            //     '#age': '29',
            //     '#salary': '9000000',
            //     '#department': 'Accountan'
            // }
            beforeEach(()=>{
                cy.GoToPageWebTables()
            })

            users.forEach((item)=>{
            it(`Should Handle Testcase ${item.testCase}`,()=>{
            
                cy.addSomeDataInWebTables(item.data)
                if(!item.testCase.toLowerCase().includes('negative')){
                    cy.contains('.rt-tr-group', item.data["#firstName"]).within(()=>{
                        cy.root().should('contain', item.data["#firstName"])
                        cy.root().should('contain', item.data["#lastName"])
                        cy.root().should('contain', item.data["#userEmail"])
                        cy.root().should('contain', item.data["#age"])
                        cy.root().should('contain', item.data["#salary"])
                        cy.root().should('contain', item.data["#department"])
                    })
                } else if(item.testCase.toLowerCase().includes('email format salah')){
                    cy.get('.modal-content')
                    .should('be.visible')

                    cy.get('#userEmail')
                    .should('have.css', 'border-color', 'rgb(220, 53, 69)')
                } else if (item.testCase.toLowerCase().includes('Gaji Kosong')){
                    cy.get('.modal-content')
                    .should('be.visible')

                    cy.get('#salary')
                    .should('have.css', 'border-color', rgb(220, 53, 69))
                } else if (item.testCase.toLowerCase().includes('Nama Terlalu Panjang')){
                    cy.get('.modal-content')
                    .should('be.visible')

                    cy.get('#firstName')
                    .should('have.css', 'border-color', rgb(220, 53, 69))
                    .and('have.length',25)
                }
                })
            })
        })

        context('Delete some data from tables',()=>{
            beforeEach(()=>{
                cy.GoToPageWebTables()    
            })

            it('Delete 1 existing data from table',()=>{
                cy.contains('.rt-tr-group', 'Vega').within(()=>{
                    cy.get('span[title="Delete"]')
                    .click()
                })

                // makesure data vega is disappear
                cy.contains('.rt-tr-group', 'Vega')
                .should('not.exist')
            })

            it(`Adding 1 valid data and then remove that data`,()=>{
                cy.fixture('dataUsers').then((user)=>{
                    const getFirstData = user[0].data
                    cy.addSomeDataInWebTables(getFirstData)

                    // validate data insert to form 
                    cy.contains('.rt-tr-group', getFirstData["#firstName"]).within(()=>{
                        cy.root().should('contain', getFirstData["#firstName"])
                        cy.root().should('contain', getFirstData["#lastName"])
                        cy.root().should('contain', getFirstData["#userEmail"])
                        cy.root().should('contain', getFirstData["#age"])
                        cy.root().should('contain', getFirstData["#salary"])
                        cy.root().should('contain', getFirstData["#department"])
                    })
                
                    //delete data
                    cy.contains('.rt-tr-group', getFirstData["#firstName"]).within(()=>{
                        cy.get('span[title="Delete"]')
                        .click()
                    })

                    // makesure data vega is disappear
                    cy.contains('.rt-tr-group', getFirstData["#firstName"])
                    .should('not.exist')
                })
            })

            it('Adding 2 data and delete 1 data ',()=>{
                cy.fixture('dataUsers').then((user)=>{
                    const getFirstData = user[0].data
                    const getSecondData = user[1].data
                    
                    //add first data
                    cy.addSomeDataInWebTables(getFirstData)

                    //add second data
                    cy.addSomeDataInWebTables(getSecondData)

                    //delete first data
                    cy.contains('.rt-tr-group', getFirstData["#firstName"]).within(()=>{
                        cy.get('span[title="Delete"]')
                        .click()
                    })

                    // makesure first data is disappear
                    cy.contains('.rt-tr-group', getFirstData["#firstName"])
                    .should('not.exist')

                    // validate second data  
                    cy.contains('.rt-tr-group', getSecondData["#firstName"]).within(()=>{
                        cy.root().should('contain', getSecondData["#firstName"])
                        cy.root().should('contain', getSecondData["#lastName"])
                        cy.root().should('contain', getSecondData["#userEmail"])
                        cy.root().should('contain', getSecondData["#age"])
                        cy.root().should('contain', getSecondData["#salary"])
                        cy.root().should('contain', getSecondData["#department"])
                    }) 
                })
            })
        })

        context('Edit Some Data',()=>{
            beforeEach(()=>{
                cy.GoToPageWebTables()    
            })

            it('Edit 1 Existing Data From Table',()=>{
                cy.contains('.rt-tr-group','Kierra').within(()=>{
                    cy.get('span[title="Edit"]')
                    .click()
                })

                cy.get('.modal-content')
                .should('be.visible')

                cy.get('#firstName')
                .should('have.attr', 'value', 'Kierra')

                cy.get('#lastName')
                .should('have.attr', 'value', 'Gentry')

                cy.get('#userEmail')
                .should('have.attr', 'value', 'kierra@example.com')

                cy.get('#age')
                .should('have.attr', 'value', '29')

                cy.get('#salary')
                .should('have.attr', 'value', '2000')

                cy.get('#department')
                .should('have.attr', 'value', 'Legal')


                cy.get('#lastName').clear().type('Marbot')

                cy.get('#submit').click()
            })

            dataAwal.forEach((dataAwalForm)=>{
                it(`Edit Data ${dataAwalForm.data["#firstName"]}` ,()=>{
                    const isiData = dataAwalForm.data
                    cy.contains('.rt-tr-group',dataAwalForm.data["#firstName"]).within(()=>{
                        cy.get('span[title="Edit"]')
                        .click()
                    })

                    cy.get('.modal-content')
                    .should('be.visible')

                    Object.entries(isiData).forEach(([selector, expectedValue])=>{
                        cy.get(selector).should('have.value', expectedValue)
                    })
                })
            })

            it('Edit data dynamic',()=>{
                cy.fixture('dataAwal').then((dA)=>{
                    const getDataFirst = dA[0].data

                    cy.contains('.rt-tr-group',getDataFirst["#firstName"]).within(()=>{
                        cy.get('span[title="Edit"]')
                        .click()
                    })

                    cy.get('.modal-content')
                    .should('be.visible')

                    const dataBaru = {
                        '#firstName' : 'Michael'
                        // '#lastName' : 'Doel',
                        // '#userEmail': 'Johnnatan_Doel@gmail.com',
                        // '#age': '29',
                        // '#salary': '9000000',
                        // '#department': 'Accountan'
                    }

                    Object.entries(dataBaru).forEach(([selector, newValue])=>{
                        cy.get(selector)
                        .clear()
                        .type(newValue)
                    })
                    
                    cy.get('#submit').click()

                    cy.contains('.rt-tr-group',dataBaru["#firstName"])
                    .within(()=>{
                        cy.root().should('contain',dataBaru['#firstName'])
                    })
                })
            })
        })

        context('Search Bar',()=>{
            beforeEach(()=>{
                cy.GoToPageWebTables()
            })

            it('Search Bar is must visible',()=>{
                cy.get('#searchBox')
                .should('be.visible')
            })

            it('Search Existing Data',()=>{
                const keyword = 'Vega'
                cy.get('#searchBox')
                .type(keyword)

                cy.get('.rt-tbody').within(()=>{
                    cy.get('.rt-tr-group').should('contain', keyword)
                })
            })
        })
})