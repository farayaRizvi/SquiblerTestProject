const data = require ('../fixtures/example.json')
export class userManagement{

    signUpUser(){
        cy.get('.scuilbler').contains('Sign Up').click()
        cy.get('[placeholder="Enter your email"]').type(data[0].email)
        cy.get('.singup-btn').click()
        cy.title().should('eq','Sign up | Squibler')
        cy.get('#username').type(data[0].name)
        cy.get('[placeholder="Enter your password"]').type(data[0].password)
        cy.get('[placeholder="Repeat your password"]').type(data[0].password)
        cy.get('.singup-btn').click()  
    }


}


export default userManagement;