import { test, expect } from '@playwright/test'
import { HomePage } from '../../pages/customerSite/homePage'
import { ConsultationPage } from '../../pages/customerSite/consultationsPage'
import consultationPageTestData from '../../test-data/consultationPageTestData.json'
import { loginSetup } from '../../utils/loginHelper'

test.describe('Consultation Page Functionality Test', async() => {

    test.beforeEach('Open Website', async({page}) => {
        
        const homePage = new HomePage(page)

        await homePage.loadHomePage()
        await homePage.closeKundaliReportModule()

    })
    test.describe('Tests Without Login', async() => {

        test('Validate Consultation Listing Page Contents', async({page}) => {

            const homePage = new HomePage(page)
            const consultationPage = new ConsultationPage(page)

            await homePage.openConsultationPage()

            await expect(page).toHaveURL('https://qa.jyotirvastuacademy.org/consultations')

            const actualPageHeaderText = await consultationPage.getConsultationPageHeaderText()
            expect(actualPageHeaderText).toEqual(consultationPageTestData.expectedConsultationHeaderText.text)

            await consultationPage.validateAllConsultationIsDisplayed()

            const actualVedicTextTitle = await consultationPage.getVedicTextTitle()
            expect(actualVedicTextTitle).toEqual(consultationPageTestData.expectedVedicTextTitle.text)

            const actualPremiumTextTitle = await consultationPage.getPremiumTextTitle()
            expect(actualPremiumTextTitle).toEqual(consultationPageTestData.expectedPremiumTextTitle.text)

            const actualThirtyminsJyotishaTextTitle = await consultationPage.getThirtyminsJyotishaTextTitle()
            expect(actualThirtyminsJyotishaTextTitle).toEqual(consultationPageTestData.expectedThirtyminsJyotishaTextTitle.text)

            const actualBirthChartTextTitleTextTitle = await consultationPage.getBirthChartTextTitleTextTitle()
            expect(actualBirthChartTextTitleTextTitle).toEqual(consultationPageTestData.expectedBirthChartTextTitle.text)

            const actualCompatibilityTextTitle = await consultationPage.getCompatibilityTextTitle()
            expect(actualCompatibilityTextTitle).toEqual(consultationPageTestData.expectedCompatibilityTextTitle.text)
                
            const actualMuhurathaTextTitle = await consultationPage.getMuhurathaTextTitle()
            expect(actualMuhurathaTextTitle).toEqual(consultationPageTestData.expectedMuhurathaTextTitle.text)
                
            const actualWeddingTextTitle = await consultationPage.getWeddingTextTitle()
            expect(actualWeddingTextTitle).toEqual(consultationPageTestData.expectedWeddingTextTitle.text)
                
            const actualGraphologyTextTitle = await consultationPage.getGraphologyTextTitle()
            expect(actualGraphologyTextTitle).toEqual(consultationPageTestData.expectedGraphologyTextTitle.text)

            const actualSignatureTextTitle = await consultationPage.getSignatureTextTitle()
            expect(actualSignatureTextTitle).toEqual(consultationPageTestData.expectedSignatureTextTitle.text)

            const actualThirtyDayGraphoTextTitle = await consultationPage.getThirtyDayGraphoTextTitle()
            expect(actualThirtyDayGraphoTextTitle).toEqual(consultationPageTestData.expectedThirtyDayGraphoTextTitle.text)

            const actualNinetyDayHealthGraphoTextTitle = await consultationPage.getNinetyDayHealthGraphoTextTitle()
            expect(actualNinetyDayHealthGraphoTextTitle).toEqual(consultationPageTestData.expectedNinetyDayHealthGraphoTextTitle.text)

            const actualVastuConsultationTextTitle = await consultationPage.getVastuConsultationTextTitle()
            expect(actualVastuConsultationTextTitle).toEqual(consultationPageTestData.expectedVastuConsultationTextTitle.text)

            const actualHowOurTextTitle = await consultationPage.getHowOurTextTitle()
            expect(actualHowOurTextTitle).toEqual(consultationPageTestData.expectedHowOurTextTitle.text)

            const actualWhyChooseTextTitle = await consultationPage.getWhyChooseTextTitle()
            expect(actualWhyChooseTextTitle).toEqual(consultationPageTestData.expectedWhyChooseTextTitle.text)

            const actualBookYourTextTitle = await consultationPage.getBookYourTextTitle()
            expect(actualBookYourTextTitle).toEqual(consultationPageTestData.expectedBookYourTextTitle.text)

            const actualFaqTextTitle = await consultationPage.getFaqTextTitle()
            expect(actualFaqTextTitle).toEqual(consultationPageTestData.expectedFaqTextTitle.text)

            await consultationPage.validateAllFAQIsDisplayed()
        
        })

        test('Validate Filter Functionality in the Consultation Page', async({page}) =>{

            const homePage = new HomePage(page)
            const consultationPage = new ConsultationPage(page)

            await homePage.openConsultationPage()

            await expect(page).toHaveURL('https://qa.jyotirvastuacademy.org/consultations')

            const actualPageHeaderText = await consultationPage.getConsultationPageHeaderText()
            expect(actualPageHeaderText).toEqual(consultationPageTestData.expectedConsultationHeaderText.text)

            await consultationPage.applyconsultantFilterOnConsultationPage()

            await consultationPage.applyFiltersOnConsultationPage()
        

        })
    })
    test.describe('Tests Requiring Login', async() => {

        test.beforeEach('Perform Login', async({page}) => {

            const homePage = new HomePage(page)

            await homePage.clickSignInButton()

            await loginSetup(page)
            
        })

    })    
    test.describe('Dummy Testing', async() => {

        test('Dummy Test', async({page}) => {

            const homePage = new HomePage(page)
            const consultationPage = new ConsultationPage(page)

            await homePage.openConsultationPage()

            //await page.pause()

            //await consultationPage.applyFiltersOnConsultationPage()

        })
    })

})