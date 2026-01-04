import Page from "./page";
import { $, $$, browser, expect } from '@wdio/globals';

class CheckoutPage extends Page {
    //Checkout Information
    get firstNamePlaceholder() {
        return $('#first-name')
    }

    get lastNamePlaceholder() {
        return $('#last-name')
    }

    get postalCodePlaceholder() {
        return $('#postal-code')
    }

    get btnContinue() {
        return $('#continue')
    }

    get btnCancel() {
        return $('#cancel')
    } 

    //Checkout Overview
    get btnFinish() {
        return $('#finish')
    }

    get cartItem() {
        return $('.cart_item')
    }

    get cartItems() { //If there is > 1 products
        return $$('.cart_item')
    }

    get summaryInfo() {
        return $('.summary_info')
    }

    get btnBackHome() {
        return $('#back-to-products')
    }

    get checkoutCompleteContainer() {
        return $('#checkout_complete_container')
    }

    get emptyPlaceholderMsg() {
        return $('//*[@id="checkout_info_container"]/div/form/div[1]/div[4]')
    }

    async inputFirstName(first_name) {
        await this.firstNamePlaceholder.setValue(first_name)
    }

    async inputLastName(last_name) {
        await this.lastNamePlaceholder.setValue(last_name)
    }

    async inputPostalCode(postal_code) {
        await this.postalCodePlaceholder.setValue(postal_code)
    }

    async checkoutProduct(first_name, last_name, postal_code) {
        await this.inputFirstName(first_name)
        await this.inputLastName(last_name)
        await this.inputPostalCode(postal_code)
        await this.btnContinue.click()
    }

    async checkoutOneProduct(first_name, last_name, postal_code) {
        await this.inputFirstName(first_name)
        await this.inputLastName(last_name)
        await this.inputPostalCode(postal_code)
        await this.btnContinue.click()
        await expect(this.cartItem).toBeExisting()
        await expect(this.summaryInfo).toBeExisting()
        await this.btnFinish.click()
    }

    async checkoutTwoProducts(first_name, last_name, postal_code) {
        await this.inputFirstName(first_name)
        await this.inputLastName(last_name)
        await this.inputPostalCode(postal_code)
        await this.btnContinue.click()
        await expect(this.cartItems).toBeExisting()
        await expect(this.summaryInfo).toBeExisting()
        await this.btnFinish()
    }

    async removeItem() {
        
    }

    async validateSuccessCheckoutOneProduct() {
        await expect(this.checkoutCompleteContainer).toBeExisting()
    }
}

export default new CheckoutPage()