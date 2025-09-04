/// <reference types = "cypress"/>
import {userManagement} from '../support/PageObjectModel/UserManagement'



describe('Verifies login and logout functionality', () => {

    beforeEach(() => {
        cy.visit('https://www.squibler.io/')

    })

    it('Signs up user - with valid data', () =>{
        const user = new userManagement();
        user.signUpUser();
    })

//    it('Logins website - with invalid data', () =>{
//         login.EnterUsername(data[1].username)
//         login.EnterPassword(data[1].password)
//         login.ClickLogin()
//         cy.url().should('not contain','overview.htm')

//     })

})
