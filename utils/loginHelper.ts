import { Page, expect } from '@playwright/test'
import { HomePage } from '../pages/customerSite/homePage'
import { LoginPage } from '../pages/customerSite/loginPage'
import loginPageTestData from '../test-data/loginPageTestData.json'

export async function loginSetup(page: Page) {

    const homePage = new HomePage(page)
    const loginPage = new LoginPage(page)

    await loginPage.enterEmailAndClickGetOTP(loginPageTestData.validEmail.email)

    await loginPage.enterOTPAndClickVerfiyButton()

    await homePage.closeKundaliReportModule()

    await expect(page).toHaveURL('https://qa.jyotirvastuacademy.org/')

    const actualUsername = await homePage.getUsername()

    expect(actualUsername).toEqual(loginPageTestData.expectedUserName.username)
}
