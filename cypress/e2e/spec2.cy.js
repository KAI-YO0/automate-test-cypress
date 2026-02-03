describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://www.allticket.com/event/SMTOWNLIVE2026inBKK')
    cy.get('#loginBtn').click()
    cy.get('#email-login').type('badsometimes5621@gmail.com')
    cy.get('#password-login').type('KimAllticket5621%^@!')  
    cy.get(':nth-child(4) > .btn > span').click()
    cy.get('#buttonWrapper > .btn').click({ force: true })
    cy.wait(1000)
    // cy.get('.btn-outline-info').click()
    cy.get('.mt-3 > .btn', { timeout: 10000 }).click({ force: true })
    cy.get(':nth-child(7) > .col-5 > .badge').click()

    cy.get('table .seat.available')
    .first()
    .click()

    cy.get('.btn-book > .ng-tns-c9-1').click()
    
  })
})