import {Page, Locator, expect, FrameLocator} from '@playwright/test'

export class RazorPayTestModePage {

    readonly page: Page
    readonly razorpayFrame: FrameLocator
    readonly contactNumber: Locator
    readonly continueButton: Locator
    readonly razorPayText: Locator
    readonly netbankingPaymentOption: Locator
    readonly kkbkOption: Locator
    readonly razorPayWelcomeText: Locator
    readonly successButton: Locator
    

    constructor(page: Page) {
        
        this.page = page
        this.razorpayFrame = page.frameLocator('.razorpay-container iframe')
        this.razorPayText = this.razorpayFrame.locator("//span[contains(text(), 'Razorpay Trusted Business')]")
        this.contactNumber = page.locator('iframe').nth(1).contentFrame().getByRole('textbox', { name: 'Mobile number' })
        this.continueButton = page.locator('iframe').nth(1).contentFrame().getByRole('button', { name: 'Continue' })
        this.netbankingPaymentOption = page.locator('iframe').nth(1).contentFrame().getByTestId('netbanking')
        this.kkbkOption = page.locator('iframe').nth(1).contentFrame().getByRole('button', { name: 'Kotak Mahindra Bank' }).first()
        this.razorPayWelcomeText = page.getByRole('heading', { name: 'Welcome to Razorpay Software' })
        this.successButton = page.getByRole('button', { name: 'Success' })

    }

    async makePayment() {

        await expect(this.contactNumber).toBeVisible()
        await this.contactNumber.fill('9900900990')

        await expect(this.continueButton).toBeVisible()
        await this.continueButton.click()

        await expect(this.razorPayText).toBeVisible()

        await expect(this.netbankingPaymentOption).toBeVisible()
        await this.netbankingPaymentOption.click()

        await expect(this.kkbkOption).toBeVisible()

        const paymentTabPromise = this.page.waitForEvent('popup');

        await this.kkbkOption.click()

        const paymentTab = await paymentTabPromise;

        await expect(paymentTab).toHaveURL(/api\.razorpay\.com\/v1\/gateway\/mocksharp\/payment/)

        //await expect.soft(this.razorPayWelcomeText).toHaveText('Welcome to Razorpay Software Private Ltd Bank')
        
        await paymentTab.getByRole('button', { name: 'Success',exact: true }).click()

    }

}