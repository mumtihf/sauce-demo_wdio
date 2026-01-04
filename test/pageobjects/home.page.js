import Page from "./page";
import { $, browser, expect } from '@wdio/globals';

class HomePage extends Page {
    get inventoryContainer() {
        return $('.inventory_container')
    }

    get addToCartBtnBackpack () {
        return $('#add-to-cart-sauce-labs-backpack')
    }

    get addToCartBtnBikeLight() {
        return $('#add-to-cart-sauce-labs-bike-light')
    }

    get backpackImageOnHomePage () {
        return $('#item_4_img_link')
    }

    get cartBtn () {
        return $('#shopping_cart_container')
    }

    get filterBtn() {
        return $('//*[@id="header_container"]/div[2]/div/span/select')
    }

    get nameAscendingFilter() {
        return $('//*[@id="header_container"]/div[2]/div/span/select/option[1]')
    }

    get nameDescendingFilter() {
        return $('//*[@id="header_container"]/div[2]/div/span/select/option[2]')
    }

    get priceAscendingFilter() {
        return $('//*[@id="header_container"]/div[2]/div/span/select/option[3]')
    }

    get priceDescendingFilter() {
        return $('//*[@id="header_container"]/div[2]/div/span/select/option[4]')
    }

    get productNames() {
        return $$('.inventory_item_name')
    }

    get productPrices() {
        return $$('.inventory_item_price')
    }

    //Cart Selector
    get backpackTitle() {
        return $('#item_4_title_link')
    }

    get bikeLightTitle() {
        return $('#item_0_title_link')
    }

    get backpackDesc() {
        return $('//*[@id="cart_contents_container"]/div/div[1]/div[3]/div[2]/div[1]')
    } 

    get bikeLightDesc() {
        return $('//*[@id="cart_contents_container"]/div/div[1]/div[4]/div[2]/div[1]')
    }

    get backpackPrice() {
        return $('//*[@id="cart_contents_container"]/div/div[1]/div[3]/div[2]/div[2]/div')
    }

    get bikeLightPrice() {
        return $('//*[@id="cart_contents_container"]/div/div[1]/div[4]/div[2]/div[2]/div')
    }

    get backpackBtnRemoveInCart() {
        return $('#remove-sauce-labs-backpack')
    }

    get bikeLightBtnRemoveInCart() {
        return $('#remove-sauce-labs-bike-light')
    }

    get shoppingBtnInCart() {
        return $('#continue-shopping')
    }

    get checkoutBtnInCart() {
        return $('#checkout')
    }

    //Detail Product
    get detailProduct() {
        return $('.inventory_details_container')
    }

    //Function to call the action to selector
    async checkoutAction() {
        await this.checkoutBtnInCart.click()
    }

    async addOneItemToCart() {
        await this.addToCartBtnBackpack.click()
        await this.cartBtn.click()
    }

    async addSecondItemsToCart() {
        await this.addToCartBtnBikeLight.click()
        await this.cartBtn.click()
    }

    async addTwoItemsToCart() {
        await this.addToCartBtnBackpack.click()
        await this.addToCartBtnBikeLight.click()
        await this.cartBtn.click()
    }

    async removeBikeLightInCart() {
        await this.bikeLightBtnRemoveInCart.click()
        await this.cartBtn.click()
    }

    async removeBackpackInCart() {
        await this.backpackBtnRemoveInCart.click()
        await this.cartBtn.click()
    }

    async detailProductBackpack() {
        await this.backpackTitle.click()
    }

    async filterNameAscending() {
        await this.filterBtn.click()
        await this.nameAscendingFilter.click()
    }

    async filterNameDescending() {
        await this.filterBtn.click()
        await this.nameDescendingFilter.click()
    }

    async filterPriceAscending() {
        await this.filterBtn.click()
        await this.priceAscendingFilter.click()
    }

    async filterPriceDescending() {
        await this.filterBtn.click()
        await this.priceDescendingFilter.click()
    }

    //Function to assert the result
    async validateOnHomePage () {
        await expect(this.backpackImageOnHomePage).toBeExisting()
        await expect(this.addToCartBtnBackpack).toBeExisting()
        await expect(this.cartBtn).toBeExisting()
    }

    async validateBackpackYourCartPage() {
        await expect(this.backpackTitle).toBeExisting()
        await expect(this.backpackDesc).toBeExisting()
        await expect(this.backpackPrice).toBeExisting()
        await expect(this.backpackBtnRemoveInCart).toBeExisting()
    }

    async validateBikeLightYourCartPage() {
        await expect(this.backpackTitle).toBeExisting()
        await expect(this.backpackDesc).toBeExisting()
        await expect(this.backpackPrice).toBeExisting()
        await expect(this.backpackBtnRemoveInCart).toBeExisting()
        await expect(this.bikeLightTitle).toBeExisting()
        await expect(this.bikeLightDesc).toBeExisting()
        await expect(this.bikeLightPrice).toBeExisting()
        await expect(this.bikeLightBtnRemoveInCart).toBeExisting()
    }

    async validateBikeLightRemovedFromCart() {
        await expect(this.backpackTitle).toBeExisting()
        await expect(this.bikeLightTitle).not.toBeDisplayed()
        await expect(this.backpackDesc).toBeExisting()
        await expect(this.backpackPrice).toBeExisting()
        await expect(this.backpackBtnRemoveInCart).toBeExisting()
    }

    async validateAllItemsRemoved() {
        await expect(this.shoppingBtnInCart).toBeExisting()
        await expect(this.checkoutBtnInCart).toBeExisting()
    } 

    async validateDetailProduct() {
        await expect(this.detailProduct).toBeExisting()
    }

    async validateNameSortedAsc() {
        await browser.waitUntil(async () => {
            return (await this.productNames).length > 1
        }, { timeout: 5000})

        const elements = await this.productNames // array of elements

        const names = []
        for (const el of elements) {
            names.push(await el.getText())
        }

        const sortedNames = [...names].sort((a, b) => a.localeCompare(b))

        await expect(names).toEqual(sortedNames)
    }

    async validateNameSortedDesc() {
        await browser.waitUntil(async () => {
            return (await this.productNames).length > 1
        }, { timeout: 5000})

        const elements = await this.productNames 

        const names = []
        for (const el of elements) {
            names.push(await el.getText())
        }

        const sortedNames = [...names].sort((a, b) => b.localeCompare(a))

        await expect(names).toEqual(sortedNames)
    }

    async validatePriceSortedAsc() {
        await browser.waitUntil(async () => {
            return (await this.productPrices).length > 1
        }, { timeout: 5000})

        const elements = await this.productPrices

        const prices = []
        for (const el of elements) {
            const priceText = await el.getText()
            const price = parseFloat(priceText.replace('$', ''))
            prices.push(price)
        }

        const sortedPrices = [...prices].sort((a, b) => a - b)

        await expect(prices).toEqual(sortedPrices)
    }

    async validatePriceSortedDesc() {
        await browser.waitUntil(async () => {
            return (await this.productPrices).length > 1
        }, { timeout: 5000})

        const elements = await this.productPrices

        const prices = []
        for (const el of elements) {
            const priceText = await el.getText()
            const price = parseFloat(priceText.replace('$', ''))
            prices.push(price)
        }

        const sortedPrices = [...prices].sort((a, b) => b - a)

        await expect(prices).toEqual(sortedPrices)
    }

    open() {
        return super.open('inventory.html')
    }
}

export default new HomePage()