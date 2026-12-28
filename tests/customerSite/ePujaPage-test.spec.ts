import { test, expect } from '@playwright/test'
import { HomePage } from '../../pages/customerSite/homePage'
import { EPujaPage } from '../../pages/customerSite/ePujaPage'
import ePujaPageTestData from '../../test-data/ePujaPageTestData.json'

test.describe('EPuja Page Functionality Test', async() => {

    test.beforeEach('Open Website', async({page}) => {

        const homePage = new HomePage(page)

        await homePage.loadHomePage()
        await homePage.closeKundaliReportModule()

    })

    test('Validate EPuja Listing Page Contents', async({page}) => {

        const homePage = new HomePage(page)
        const ePujaPage = new EPujaPage(page)

        await homePage.openEPujaPage()

        await expect(page).toHaveURL('https://qa.jyotirvastuacademy.org/e-puja')

        const actualPageHeaderText = await ePujaPage.getEPujaPageHeaderText()
        expect(actualPageHeaderText).toEqual(ePujaPageTestData.expectedEPujaHeaderText.text)

        await ePujaPage.compareDayEPujaCountAndEPujaCount()

        await ePujaPage.validateAllEPujaIsDisplayed()

        const actualAboutPujaTextTitle = await ePujaPage.getAboutPujaTextTitle()
        expect(actualAboutPujaTextTitle).toEqual(ePujaPageTestData.expectedAboutPujaTextTitle.text)

        const actualExperienceAuthTextTitle = await ePujaPage.getExperienceAuthTextTitle()
        expect(actualExperienceAuthTextTitle).toEqual(ePujaPageTestData.expectedExperienceAuthTextTitle.text)

        const actualPujaSignificanceTextTitle = await ePujaPage.getPujaSignificanceTextTitle()
        expect(actualPujaSignificanceTextTitle).toEqual(ePujaPageTestData.expectedPujaSignificanceTextTitle.text)

        const actualHomaSignificanceTextTitle = await ePujaPage.getHomaSignificanceTextTitle()
        expect(actualHomaSignificanceTextTitle).toEqual(ePujaPageTestData.expectedHomaSignificanceTextTitle.text)

        const actualHowArePujaTextTitle = await ePujaPage.getHowArePujaTextTitle()
        expect(actualHowArePujaTextTitle).toEqual(ePujaPageTestData.expectedHowArePujaTextTitle.text)
        
        const actualWhyChooseTextTitle = await ePujaPage.getWhyChooseTextTitle()
        expect(actualWhyChooseTextTitle).toEqual(ePujaPageTestData.expectedWhyChooseTextTitle.text)
        
        const actualHowItWorksTextTitle = await ePujaPage.getHowItWorksTextTitle()
        expect(actualHowItWorksTextTitle).toEqual(ePujaPageTestData.expectedHowItWorksTextTitle.text)

        const actualFaqTextTitle = await ePujaPage.getFaqTextTitle()
        expect(actualFaqTextTitle).toEqual(ePujaPageTestData.expectedFaqTextTitle.text)

        await ePujaPage.validateAllFAQIsDisplayed()
        
    })

})