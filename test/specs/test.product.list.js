import homePage from "../pageobjects/home.page"
import loginPage from "../pageobjects/login.page"

describe('Product List', () => {
    beforeEach(async () => {
        await loginPage.open()
        await loginPage.login('standard_user', 'secret_sauce')
    })

    it('TC_05 - Add 1 product to cart', async () => {
        await homePage.addOneItemToCart()

        //assertion
        await homePage.validateBackpackYourCartPage()
    })

    it('TC_06 - Add >1 products to the cart', async () => {
        await homePage.addSecondItemsToCart()

        //assertion
        await homePage.validateBikeLightYourCartPage()
    })

    it('TC-07 - Remove one of products from the cart', async () => {
        await homePage.removeBikeLightInCart()

        //assertion
        await homePage.validateBikeLightRemovedFromCart()
    })

    it('TC_08 - Remove all of products from the cart', async () => {
        await homePage.removeBackpackInCart()

        //assertion
        await homePage.validateAllItemsRemoved()
    })

    it('TC_09 - Filter products from A to Z', async () => {
        await homePage.filterNameAscending()

        //assertion
        await homePage.validateNameSortedAsc()
    })

    it('TC_10 - Filter products from Z to A', async () => {
        await homePage.filterNameDescending()

        //assertion
        await homePage.validateNameSortedDesc()
    })

    it('TC_11 - Filter products from lowest price to high', async () => {
        await homePage.filterPriceAscending()

        //assertion
        await homePage.validatePriceSortedAsc()
    })

    it('TC_12 - Filter products from highest price to low', async () => {
        await homePage.filterPriceDescending()

        //assertion
        await homePage.validatePriceSortedDesc()
    })

    it('TC_13 - Shows detail product', async () => {
        await homePage.detailProductBackpack()

        //assertion
        await homePage.validateDetailProduct()
    })
})