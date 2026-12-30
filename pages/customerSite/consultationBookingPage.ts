import {Page, Locator, expect} from '@playwright/test'
import consultationInsidePageTestData from '../../test-data/consultationInsidePageTestData.json'

export class ConsultationBookingPage {

    readonly page: Page
    readonly jvaLogo: Locator
    readonly consultationBookingPageConsultationText: Locator
    readonly addressInfo: Locator
    readonly pincodeInfo: Locator
    readonly specificQuestionInfo: Locator
    readonly acceptTerms: Locator
    readonly continueToPaymentButton: Locator
    readonly bookingSuccessPageBookingConfirmedText: Locator
    readonly bookingSuccessPageGoHomeButton: Locator
    

    constructor(page: Page) {
        
        this.page = page
        this.jvaLogo = page.locator('//a[@class="flex items-center"]')
        this.consultationBookingPageConsultationText = page.locator(".text-2xl.font-bold")
        this.addressInfo = page.locator('//input[@name="address"]')
        this.pincodeInfo = page.locator('//input[@name="pincode"]')
        this.specificQuestionInfo = page.locator('//input[@type="text"]')
        this.acceptTerms = page.locator("#accept-terms")
        this.continueToPaymentButton = page.locator("//span[contains(text(), 'CONTINUE TO PAYMENT')]")
        this.bookingSuccessPageBookingConfirmedText = page.locator(".noto-serif-display.text-center")
        this.bookingSuccessPageGoHomeButton = page.getByRole('link', { name: 'Go Home' })

    }

    async getConsultationBookingPageConsultationText() {

        const text = await this.consultationBookingPageConsultationText.textContent()

        return text?.trim()
    
    }

    async fillInformation() {

        //await this.addressInfo.fill('Karaikudi Angadi, Sivaganga district, Tamil Nadu')
        //await this.pincodeInfo.fill('630001')
        await this.specificQuestionInfo.fill('What decision or data from my side are you waiting on?')

    }

    async clickAcceptTerms() {

        await this.acceptTerms.click()
    }

    async clickContinueToPaymentButton() {

        await expect(this.continueToPaymentButton).toBeVisible()
        await this.continueToPaymentButton.click()
        
    }

    async checkBookingSuccess() {

        await expect(this.page).toHaveURL(/^https:\/\/qa\.jyotirvastuacademy\.org\/booking\/[a-f0-9-]+\/success$/, { timeout: 15000 })
        await expect(this.bookingSuccessPageBookingConfirmedText).toHaveText("Your booking is confirmed!")
        await expect(this.bookingSuccessPageGoHomeButton).toBeVisible()

    }

}