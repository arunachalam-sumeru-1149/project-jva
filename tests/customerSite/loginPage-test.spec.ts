import { test, expect } from '@playwright/test'
import { HomePage } from '../../pages/customerSite/homePage'
import { LoginPage } from '../../pages/customerSite/loginPage'
import loginPageTestData from '../../test-data/loginPageTestData.json'
import { loginSetup } from '../../utils/loginHelper'

test.describe('Login Page Functionality Test', async() => {

    test.beforeEach('Open Website', async({page}) => {
        
        const homePage = new HomePage(page)

        await homePage.loadHomePage()
        await homePage.closeKundaliReportModule()
        await homePage.clickSignInButton()

    })
    test.only('Positive Login Flow Test', async({page}) => {

        await loginSetup(page)

    })

})