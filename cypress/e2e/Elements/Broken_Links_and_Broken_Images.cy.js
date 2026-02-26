describe('This Page is for Broken Links and Broken Images',()=>{
    beforeEach(()=>{
        cy.PageElements()
        cy.GoToPageBrokenLinksAndBrokenImage()
    })

    it('Should Have H1 Broken Links - Images',()=>{
        cy.contains('.text-center','Broken Links - Images')
        .should('be.visible')
    })

    context('URL\'s',()=>{
        it('Validate Broken Links',()=>{
            cy.contains('a','Click Here for Broken Link').then(($link)=>{
                const url = $link.prop('href');

                cy.request({
                    url: url,
                    failOnStatusCode: false
                }).then((response)=>{
                    expect(response.status).to.eq(500)
                    cy.log(`Link ini terbukti broken, terbukti dengan status: ${response.status}`)
                })
            })
        })

        it('Valid Links',()=>{
            cy.contains('a','Click Here for Valid Link').then(($link)=>{
                const url = $link.prop('href')

                cy.request(url).its('status').should('equal',200)
            })
        })
    })

    context('Images',()=>{
        it('Valid Image',()=>{
            cy.get('img').each(($img, index)=>{
                cy.wrap($img).should('be.visible').and(($el)=>{
                    const imgElement = $el[0]

                    if(index === 0) {
                        expect(imgElement.naturalWidth).to.be.greaterThan(0)
                    } else if(index === 1){
                        expect(imgElement.naturalWidth).to.equal(0)
                    }
                })
            })
        })

        it('Validating Broken Images with soft 404 check',()=>{
            cy.get('.row img').last().then(($img)=>{
                const src = $img.prop('src')

                cy.request({
                    url: src,
                    failOnStatusCode: false
                }).then((response)=>{
                    expect(response.headers['content-type']).to.not.include('image')
                    expect(response.headers['content-type']).to.include('text/html')
                    cy.log('Confirmed: Ini adalah broken image karena server mengirim HTML, bukan Image');
                })
            })
        })
    })
})