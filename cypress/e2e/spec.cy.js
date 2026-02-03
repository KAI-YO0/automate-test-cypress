describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://google.com')
    cy.get('#APjFqb').type('Andrew Tate')
    cy.get('.XPuBac').click()
    cy.get('.FPdoLc > center > .gNO89b').click()
    cy.debug()
    cy.get('[style="width: 304px; height: 78px;"] > div > iframe').click()
  })
})