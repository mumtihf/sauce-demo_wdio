import homePage from "../pageobjects/home.page"
import loginPage from "../pageobjects/login.page"

describe('Login', () => {
    beforeEach(async () => {
        await loginPage.open()
    })

    it('TC_01 - Login with valid credentials', async () => {
        await loginPage.login('standard_user', 'secret_sauce')

        //assertion
        await homePage.validateOnHomePage()
    })

    it('TC_02 - Login with invalid credentials', async () => {
        await loginPage.login('invalid_user', 'invalid_password')

        // assertion
        await expect(loginPage.wrongPasswordTxtbox).toHaveText('Epic sadface: Username and password do not match any user in this service')
    })

    it('TC_03 - Login with locked out user data', async () => {
        await loginPage.login('locked_out_user', 'secret_sauce')

        // assertion
        await expect(loginPage.errorMsgLockedOutUser).toHaveText('Epic sadface: Sorry, this user has been locked out.')
    })

    it('TC_04 - Login with performance glitch user data', async () => {
        await loginPage.login('performance_glitch_user', 'secret_sauce')

        // assertion
        console.log('Waiting for Home Page...')
        await homePage.validateOnHomePage()
    })
})