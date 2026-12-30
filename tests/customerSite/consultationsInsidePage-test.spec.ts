import { test, expect } from '@playwright/test'
import { HomePage } from '../../pages/customerSite/homePage'
import { ConsultationPage } from '../../pages/customerSite/consultationsPage'
import { ConsultationInsidePage} from '../../pages/customerSite/consultationInsidePage'
import { ConsultationBookingPage} from '../../pages/customerSite/consultationBookingPage'
import { RazorPayTestModePage } from '../../pages/customerSite/razorPayTestModePage'
import consultationPageTestData from '../../test-data/consultationPageTestData.json'
import consultationInsidePageTestData from '../../test-data/consultationInsidePageTestData.json'
import { loginSetup } from '../../utils/loginHelper'

test.describe('Consultation Page Functionality Test', async() => {

    test.beforeEach('Open Website', async({page}) => {
        
        const homePage = new HomePage(page)

        await homePage.loadHomePage()
        await homePage.closeKundaliReportModule()

    })
    test.describe('Tests Without Login', async() => {

    })
    test.describe('Tests Requiring Login', async() => {

        test.beforeEach('Perform Login', async({page}) => {

            const homePage = new HomePage(page)

            await homePage.clickSignInButton()

            await loginSetup(page)
            
        })

        test.only('Validate Consultation Flow throughtout Booking', async({page}) => {

            const homePage = new HomePage(page)
            const consultationPage = new ConsultationPage(page)
            const consultationInsidePage = new ConsultationInsidePage(page)
            const consultationBookingPage = new ConsultationBookingPage(page)
            const razorPayTestModePage = new RazorPayTestModePage(page)

            await homePage.openConsultationPage()

            await expect(page).toHaveURL('https://qa.jyotirvastuacademy.org/consultations')

            const actualPageHeaderText = await consultationPage.getConsultationPageHeaderText()
            expect(actualPageHeaderText).toEqual(consultationPageTestData.expectedConsultationHeaderText.text)

            await consultationPage.selectConsultation(consultationPageTestData.expectedConsultationCard[0])

            await expect(page).toHaveURL('https://qa.jyotirvastuacademy.org/consultations/graphology-consultation')

            const actualConsultationInsidePageConsultationText = await consultationInsidePage.getConsultationInsidePageConsultationText()
            expect(actualConsultationInsidePageConsultationText).toEqual(consultationInsidePageTestData.expectedConsultationInsidePageConsultationText[0])

            await consultationInsidePage.checkAvailbilityAndSelectDate()
            await consultationInsidePage.selectExpert()
            await consultationInsidePage.selectTimeSlots()
            await consultationInsidePage.clickBookNowButton()

            await expect(page).toHaveURL('https://qa.jyotirvastuacademy.org/consultations/book')

            const actualConsultationBookingPageConsultationText = await consultationBookingPage.getConsultationBookingPageConsultationText()
            expect(actualConsultationBookingPageConsultationText).toEqual(consultationInsidePageTestData.expectedConsultationInsidePageConsultationText[0])

            await consultationBookingPage.getConsultationBookingPageConsultationText()
            await consultationBookingPage.fillInformation()
            await consultationBookingPage.clickAcceptTerms()
            await consultationBookingPage.clickContinueToPaymentButton()

            await razorPayTestModePage.makePayment()

            await page.pause()
            
            await consultationBookingPage.checkBookingSuccess()
            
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