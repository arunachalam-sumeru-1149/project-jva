import {Page, Locator, expect} from '@playwright/test'

export class LoginPage{

    readonly page: Page
    readonly jvaLogo: Locator
    readonly welcomeText: Locator
    readonly emailMobileInput: Locator
    readonly getOTPButton: Locator
    readonly otpInput: Locator
    readonly loginButton: Locator
    readonly resendButton: Locator
    

    constructor(page: Page) {
        
        this.page = page
        this.jvaLogo = page.locator('//a[@class="flex justify-center"]')
        this.welcomeText = page.locator(".font-serif")
        this.emailMobileInput = page.locator('//input[@data-slot="form-control"]')
        this.getOTPButton = page.locator('//button[@type="submit"]')
        this.otpInput = page.locator('//div[@data-slot="input-otp-slot"]')
        this.loginButton = page.locator('//button[@type="submit"]')
        this.resendButton = page.locator('//button[@type="button"]')
        

    }

    async enterEmailAndClickGetOTP(email: string) {
        
        await expect.soft(this.jvaLogo).toBeVisible()
        await expect.soft(this.welcomeText).toBeVisible()

        await this.emailMobileInput.fill(email)
        await this.getOTPButton.click()

    }

    async enterOTPAndClickVerfiyButton() {

        await expect(this.otpInput).toHaveCount(4)

        await expect(this.otpInput.first()).toBeVisible()

        console.log("Please enter the OTP manually")

        await expect(async () =>{

        
            const otpValues = await this.otpInput.allTextContents()

            expect(otpValues.every(value =>/^\d$/.test(value.trim()))).toBeTruthy()

        }).toPass({
            timeout: 120000
        })

        console.log("OTP entered successfully")
        
    }

}