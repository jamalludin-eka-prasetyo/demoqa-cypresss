describe('This Page is for Page Upload and Downdload',()=>{
    beforeEach(()=>{
        cy.PageElements()
        cy.GoToPageUploadandDownload()
    })

    it('Should goto Correct Url',()=>{
        cy.url().should('include','upload-download')
    })
    
    it('Should have H1 upload-download',()=>{
        cy.contains('.text-center','Upload and Download')
        .should('be.visible')
    })

    it('Should have 1 button download',()=>{
        cy.get('#downloadButton').should('be.visible')
    })

    it('Should have 1 input for Upload file',()=>{
        cy.get('#uploadFile').should('be.visible')
    })

    context('File Upload',()=>{
        it('Upload File',()=>{
            const fileName = 'Test_Upload.txt'
    
            cy.get('input[type="file"]').selectFile(`cypress/test_data/${fileName}`)
    
            cy.get('#uploadedFilePath')
            .should('be.visible')
            .and('contain', fileName)
        })
    })

    context('Download File',()=>{
        it('Download File',()=>{

            const sampleFile = 'sampleFile.jpeg'
            cy.get('#downloadButton').click()

            cy.readFile(`cypress/downloads/${sampleFile}`).should('exist')
        })
    })
})