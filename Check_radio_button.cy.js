/// <reference types='cypress' />

describe('pruebaratio', () =>{

    it('ratio', () =>{

        cy.visit('https://primereact.org/radiobutton/')
        cy.get('#A').check({force:true}).should('be.checked')
        cy.get('#M').should('not.be.checked')
    })


})