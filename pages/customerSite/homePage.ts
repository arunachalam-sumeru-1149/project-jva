import {Page, Locator} from '@playwright/test'

export class HomePage {

    readonly page: Page
    readonly jvaLogo: Locator
    readonly kundaliReportCloseButton: Locator
    readonly consultationsButton: Locator
    readonly ePujaButton: Locator
    readonly signinButton: Locator
    

    constructor(page: Page) {
        
        this.page = page
        this.jvaLogo = page.locator('//a[@class="flex items-center"]')
        this.kundaliReportCloseButton = page.locator('.lucide.lucide-x')
        this.consultationsButton = page.locator("(//a[contains(text(), 'Consultations')])[1]")
        this.ePujaButton = page.locator("//a[contains(text(), 'ePuja')]")
        this.signinButton = page.locator("//a[contains(text(), 'SIGN IN')]")

    }

    async loadHomePage() {

        await this.page.goto('https://qa.jyotirvastuacademy.org/')

    }

    async closeKundaliReportModule() {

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







}