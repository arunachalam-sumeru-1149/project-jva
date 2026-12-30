import {Page, Locator, expect} from '@playwright/test'

export class HomePage {

    readonly page: Page
    readonly jvaLogo: Locator
    readonly birthCardPopup: Locator
    readonly kundaliReportCloseButton: Locator
    readonly consultationsButton: Locator
    readonly ePujaButton: Locator
    readonly signinButton: Locator
    readonly username: Locator
    

    constructor(page: Page) {
        
        this.page = page
        this.jvaLogo = page.locator('//a[@class="flex items-center"]')
        this.birthCardPopup = page.locator('//h2[@data-slot="dialog-title"]')
        this.kundaliReportCloseButton = page.locator('.lucide.lucide-x')
        this.consultationsButton = page.locator("(//a[contains(text(), 'Consultations')])[1]")
        this.ePujaButton = page.locator("//a[contains(text(), 'ePuja')]")
        this.signinButton = page.locator("//a[contains(text(), 'SIGN IN')]")
        this.username = page.locator('//span[@class="text-sm font-semibold"]')

    }

    async loadHomePage() {

        await this.page.goto('https://qa.jyotirvastuacademy.org/')
        //await this.page.goto('https://qa.jyotirvastuacademy.org/consultations/graphology-consultation')

    }

    async closeKundaliReportModule() {

        await expect.soft(this.birthCardPopup).toBeVisible()

        await this.kundaliReportCloseButton.click()

    }

    async openConsultationPage() {

        await this.consultationsButton.click()

    }

    async openEPujaPage() {

        await this.ePujaButton.click()

    }

    async clickSignInButton() {

        await this.signinButton.click()

    }

    async getUsername() {

        const username = await this.username.textContent()

        return username?.trim()
        
    }







}