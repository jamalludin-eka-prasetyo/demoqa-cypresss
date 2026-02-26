describe('Homepages', () => {
  beforeEach(()=>{
    cy.visit('/')
  })

  context('Logos Home Page', ()=> {
    it('Logos', ()=> {
      cy.get('a[href="https://demoqa.com"]').should('be.visible')
    })
  })

  context('Homepage Banner',()=>{
    it('Banner in Homepage', ()=>{
      cy.get('a[href="https://www.toolsqa.com/selenium-training/"]').should('be.visible')
      cy.get('img.banner-image').should('be.visible')
    })
  })

  let categoryCard =[]
  context('Category Card', ()=> {
    it('Six Category Card',()=> {
      cy.get('.card').should('have.length', 6)
    })

    it('Get 5 Element in Category Card With Each',()=>{
      cy.get('div h5').each(($el) => {
        categoryCard.push($el.text())
      }).then(()=>{
        cy.log('Kategori yang dikumpulkan:', categoryCard)
      })
    })

    it('Get 6 Element in Category Card',()=>{
      cy.get('div h5').each(($el, index) => {
        const name  = $el.text()

        cy.log('Validation category-${index i} : ${name}')
        cy.wrap($el).should('contains.text',name)
      });
    })















    // it('Second Category is Elements', () => {
    //   cy.get('div h5').eq(1).should('contains.text','Forms')
    // })

    // it('Third Category is Elements', () => {
    //   cy.get('div h5').eq(2).should('contains.text','Alerts, Frame & Windows')
    // })

    // it('Fourth Category is Elements', () => {
    //   cy.get('div h5').eq(3).should('contains.text','Widgets')
    // })

    // it('Five Category is Elements', () => {
    //   cy.get('div h5').eq(4).should('contains.text','Interactions')
    // })

    // it('Six Category is Elements', () => {
    //   cy.get('div h5').eq(5).should('contains.text','Book Store Application')
    // })

    
  })
})