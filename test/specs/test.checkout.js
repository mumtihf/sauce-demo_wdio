import homePage from "../pageobjects/home.page"
import loginPage from "../pageobjects/login.page"
import checkoutPage from "../pageobjects/checkout.page"

describe('Checkout Product (Standard user)', async () => {
    beforeEach(async () => {
        await loginPage.open()
        await loginPage.login('standard_user', 'secret_sauce')
    })

    it('TC_14 - Success to checkout 1 product', async () => {
        await homePage.addOneItemToCart()
        await homePage.checkoutAction()
        await checkoutPage.checkoutOneProduct('Mumti', 'Hany', '15416')

        //assertion
        await checkoutPage.validateSuccessCheckoutOneProduct()
    })

    it('TC_15 - Success to checkout >1 products', async () => {
        await homePage.addTwoItemsToCart()
        await homePage.checkoutAction()
        await checkoutPage.checkoutOneProduct('Mumti', 'Hany', '15416')

        //assertion
        await checkoutPage.validateSuccessCheckoutOneProduct()
    })

    it('TC_16 - `Your Information` page - Shows validation message when `First Name` field is empty', async () => {
        await homePage.addOneItemToCart()
        await homePage.checkoutAction()
        await checkoutPage.checkoutProduct('', 'Hany', '15416')

        //assertion
        await expect(checkoutPage.emptyPlaceholderMsg).toHaveText('Error: First Name is required')
    })

    it('TC_18 - `Your Information` page - Shows validation message when `Last Name` field is empty', async () => {
        await homePage.cartBtn.click()
        await homePage.checkoutAction()
        await checkoutPage.checkoutProduct('Mumti', '', '15416')

        //assertion
        await expect(checkoutPage.emptyPlaceholderMsg).toHaveText('Error: Last Name is required')
    })

    it('TC_18 - `Your Information` page - Shows validation message when `Zip/Postal Code` field is empty', async () => {
        await homePage.cartBtn.click()
        await homePage.checkoutAction()
        await checkoutPage.checkoutProduct('Mumti', 'Hany', '')

        //assertion
        await expect(checkoutPage.emptyPlaceholderMsg).toHaveText('Error: Postal Code is required')
    })

    it('TC_23 - `Your Information` page - Shows validation message when all of fields are empty', async () => {
        await homePage.cartBtn.click()
        await homePage.checkoutAction()
        await checkoutPage.checkoutProduct('', '', '')

        //assertion
        await expect(checkoutPage.emptyPlaceholderMsg).toHaveText('Error: First Name is required')
    })

    it('TC_25 - Cancel checkout after fill your information on `Checkout: Review` page', async () => {
        await homePage.cartBtn.click()
        await homePage.checkoutAction()
        await checkoutPage.checkoutProduct('Mumti', 'Hany', '15416')
        await checkoutPage.btnCancel.click()

        //assert
        await expect(homePage.inventoryContainer).toBeExisting()
        await expect(homePage.backpackBtnRemoveInCart).toBeExisting()
    })

    it('TC_26 - Cancel checkout after fill your information on `Checkout: Review` page shows, then remove one of product and checkout again successful', async () => {
        await homePage.addSecondItemsToCart()
        await homePage.checkoutAction()
        await checkoutPage.btnCancel.click()
        await homePage.removeBikeLightInCart()
        await homePage.checkoutAction()
        await checkoutPage.checkoutOneProduct('Mumti', 'Hany', '15416')

        //assert
        await checkoutPage.validateSuccessCheckoutOneProduct()
    })
})