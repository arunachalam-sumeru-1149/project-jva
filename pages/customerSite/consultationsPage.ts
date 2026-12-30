import {Page, Locator, expect} from '@playwright/test'
import consultationPageTestData from '../../test-data/consultationPageTestData.json'

export class ConsultationPage {

    readonly page: Page
    readonly jvaLogo: Locator
    readonly consultationPageHeaderText: Locator
    readonly consultationCount: Locator
    readonly consultationCard: Locator
    readonly consultationSkeleton: Locator
    readonly consultationName: Locator
    readonly filtersOfConsultationCards: Locator
    readonly consultationDescription: Locator
    readonly consultationPrice: Locator
    readonly bookButton: Locator
    readonly vedicTextTitle: Locator
    readonly premiumTextTitle: Locator
    readonly thirtyminsJyotishaTextTitle: Locator
    readonly birthChartTextTitle: Locator
    readonly compatibilityTextTitle: Locator
    readonly muhurathaTextTitle: Locator
    readonly weddingTextTitle: Locator
    readonly graphologyTextTitle: Locator
    readonly signatureTextTitle: Locator
    readonly thirtyDayGraphoTextTitle: Locator
    readonly ninetyDayHealthGraphoTextTitle: Locator
    readonly vastuConsultationTextTitle: Locator
    readonly howOurTextTitle: Locator
    readonly whyChooseTextTitle: Locator
    readonly bookYourTextTitle: Locator
    readonly faqTextTitle: Locator
    readonly faqQuestions: Locator
    readonly faqAnswers: Locator
    readonly consultantName: Locator
    readonly noConsultationMessage: Locator
    readonly resetButton: Locator
    readonly consultationInsidePageText: Locator
    

    constructor(page: Page) {
        
        this.page = page
        this.jvaLogo = page.locator('//a[@class="flex items-center"]')
        this.consultationPageHeaderText = page.locator('.noto-serif-display.z-50')
        this.consultationCount = page.locator("(//span[@class='font-semibold text-[#05103A]'])[1]")
        this.consultationCard = page.locator("//a[@class='cursor-pointer']")
        this.consultationSkeleton = page.locator('[data-slot="skeleton"]')
        this.consultationName = page.locator(".min-w-0.flex-1.text-2xl")
        this.filtersOfConsultationCards = page.locator(".border-input.text-primary")
        this.consultationDescription = page.locator(".font-light.break-words")
        this.consultationPrice = page.locator(".min-w-0.flex-1.text-lg")
        this.bookButton = page.locator('//span[@class="text-xs"]')
        this.vedicTextTitle = page.locator(".text-2xl.font-semibold")
        this.premiumTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[1]")
        this.thirtyminsJyotishaTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[2]")
        this.birthChartTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[3]")
        this.compatibilityTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[4]")
        this.muhurathaTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[5]")
        this.weddingTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[6]")
        this.graphologyTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[7]")
        this.signatureTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[8]")
        this.thirtyDayGraphoTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[9]")
        this.ninetyDayHealthGraphoTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[10]")
        this.vastuConsultationTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[11]")
        this.howOurTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[12]")
        this.whyChooseTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[13]")
        this.bookYourTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[14]")
        this.faqTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[15]")
        this.faqQuestions = page.locator(".items-start.justify-between.gap-4.rounded-md")
        this.faqAnswers = page.locator("//div[@class='pt-0 pb-4 text-sm text-black md:text-base']")
        this.consultantName = page.locator(".text-sm.outline-hidden.transition")
        this.noConsultationMessage = page.locator(".text-muted-foreground.pt-12.text-center.text-xs")
        this.resetButton = page.locator("//button[text()='Reset']")
        this.consultationInsidePageText = page.locator('//h1[@class="text-brand-dark mb-4 font-serif text-3xl leading-tight font-bold lg:text-5xl"]')
        

    }

    async getConsultationPageHeaderText() {

        const text = await this.consultationPageHeaderText.textContent()

        return text?.trim()
    
    }

    async getTotalConsulationCount() {

        await expect.soft(this.consultationSkeleton.first()).toBeHidden()

        const count = await this.consultationCount.textContent()

        return Number(count?.trim())

    }

    async getTotalConsulationCardCount() {

        await expect.soft(this.consultationSkeleton.first()).toBeHidden()
        const expectedConsulationCount = await this.getTotalConsulationCount()
        await expect.soft(this.consultationCard).toHaveCount(expectedConsulationCount)
        const consultationCardCount = await this.consultationCard.count()

        return consultationCardCount

    }

    async clickFilterResetButton() {

        await this.resetButton.click()
    }

    async validateAllConsultationIsDisplayed() {

        const expectedCount = await this.getTotalConsulationCount()

        //expect.soft(expectedCount).not.toEqual(0)

        await expect.soft(this.consultationName).toHaveCount(expectedCount)

        await expect.soft(this.consultationDescription).toHaveCount(expectedCount)

        await expect.soft(this.consultationPrice).toHaveCount(expectedCount)

        await expect.soft(this.bookButton).toHaveCount(expectedCount)

    }

    async getVedicTextTitle() {

        const text = await this.vedicTextTitle.textContent()

        return text?.trim()
    }

    async getPremiumTextTitle() {

        const text = await this.premiumTextTitle.textContent()

        return text?.trim()
    }

    async getThirtyminsJyotishaTextTitle() {

        const text = await this.thirtyminsJyotishaTextTitle.textContent()

        return text?.trim()
    }
    
    async getBirthChartTextTitleTextTitle() {

        const text = await this.birthChartTextTitle.textContent()

        return text?.trim()
    }

    async getCompatibilityTextTitle() {

        const text = await this.compatibilityTextTitle.textContent()

        return text?.trim()
    }

    async getMuhurathaTextTitle() {

        const text = await this.muhurathaTextTitle.textContent()

        return text?.trim()
    }

    async getWeddingTextTitle() {

        const text = await this.weddingTextTitle.textContent()

        return text?.trim()
    }
    
    async getGraphologyTextTitle() {

        const text = await this.graphologyTextTitle.textContent()

        return text?.trim()
    }

    async getSignatureTextTitle() {

        const text = await this.signatureTextTitle.textContent()

        return text?.trim()
    }

    async getThirtyDayGraphoTextTitle() {

        const text = await this.thirtyDayGraphoTextTitle.textContent()

        return text?.trim()
    }

    async getNinetyDayHealthGraphoTextTitle() {

        const text = await this.ninetyDayHealthGraphoTextTitle.textContent()

        return text?.trim()
    }

    async getVastuConsultationTextTitle() {

        const text = await this.vastuConsultationTextTitle.textContent()

        return text?.trim()
    }

    async getHowOurTextTitle() {

        const text = await this.howOurTextTitle.textContent()

        return text?.trim()
    }

    async getWhyChooseTextTitle() {

        const text = await this.whyChooseTextTitle.textContent()

        return text?.trim()
    }

    async getBookYourTextTitle() {

        const text = await this.bookYourTextTitle.textContent()

        return text?.trim()
    }

    async getFaqTextTitle() {

        const text = await this.faqTextTitle.textContent()

        return text?.trim()
    }

    async validateAllFAQIsDisplayed() {

        const expectedFAQCount = consultationPageTestData.expectedFAQCount.number

        await expect.soft(this.faqQuestions).toHaveCount(expectedFAQCount)
        await expect.soft(this.faqAnswers).toHaveCount(expectedFAQCount)

    }

    async applyconsultantFilterOnConsultationPage() {

        const initialConsultationCount = await this.getTotalConsulationCount()

        const initialConsultationCardCount = await this.getTotalConsulationCardCount()

        const consultantNameList = await this.consultantName.allTextContents()

        for(let i = 0; i < consultantNameList.length; i++) {

            const oneOfConsultant = consultantNameList[i].trim()

            console.log(`Validating Consultant: ${oneOfConsultant}`)

            await this.consultantName.nth(i).click()

            const actualConsultationCount = await this.getTotalConsulationCount()

            const actualConsultationCardCount = await this.getTotalConsulationCardCount()

            if (actualConsultationCount === 0) {

                await expect.soft(this.noConsultationMessage, `For this ${oneOfConsultant} Filter: Validation message is missing`).toBeVisible()

                expect.soft(actualConsultationCardCount, `For this ${oneOfConsultant} Filter: Consultation Card should't be Displayed`).toBe(0)

            } else {

                await expect.soft(this.noConsultationMessage, `For this ${oneOfConsultant} Filter: Validation message shouldn't be Displayed`).toBeHidden()

                await expect.soft(this.consultationCard, `For this ${oneOfConsultant} Filter: Consultation Card Mismatch`).toHaveCount(actualConsultationCount)

                await this.validateAllConsultationIsDisplayed()

            }

            console.log(`Validation of the: ${oneOfConsultant} consultant is done`)

            await this.clickFilterResetButton()

            const afterResetConsultationCount = await this.getTotalConsulationCount()

            const afterResetConsultationCardCount = await this.getTotalConsulationCardCount()

            expect.soft(afterResetConsultationCount, `After Filter Reset: Consultation Count Mismatch`).toBe(initialConsultationCount)

            expect.soft(afterResetConsultationCardCount, `After Filter Reset: Consultation Card Mismatch`).toBe(initialConsultationCardCount)

        }

    }

    async applyFiltersOnConsultationPage() {

        const initialConsultationCount = await this.getTotalConsulationCount()

        const initialConsultationCardCount = await this.getTotalConsulationCardCount()

        const filtersList = await this.filtersOfConsultationCards.evaluateAll(
            elements => elements.map(element => (element as HTMLButtonElement).value))

        for(let i = 0; i < filtersList.length; i++) {

            const oneOfFilters = filtersList[i].trim()

            console.log(`Validating Filter: ${oneOfFilters}`)

            await this.filtersOfConsultationCards.nth(i).click()

            const actualConsultationCount = await this.getTotalConsulationCount()

            const actualConsultationCardCount = await this.getTotalConsulationCardCount()

            if (actualConsultationCount === 0) {

                await expect.soft(this.noConsultationMessage, `For this ${oneOfFilters} Filter: Validation message is missing`).toBeVisible()

                expect.soft(actualConsultationCardCount, `For this ${oneOfFilters} Filter: Consultation Card should't be Displayed`).toBe(0)

            } else {

                await expect.soft(this.noConsultationMessage, `For this ${oneOfFilters} Filter: Validation message shouldn't be Displayed`).toBeHidden()

                await expect.soft(this.consultationCard, `For this ${oneOfFilters} Filter: Consultation Card Mismatch`).toHaveCount(actualConsultationCount)

                await this.validateAllConsultationIsDisplayed()

            }

            console.log(`Validation of the: ${oneOfFilters} filter is done`)

            await this.clickFilterResetButton()

            const afterResetConsultationCount = await this.getTotalConsulationCount()

            const afterResetConsultationCardCount = await this.getTotalConsulationCardCount()

            expect.soft(afterResetConsultationCount, `After Filter Reset: Consultation Count Mismatch`).toBe(initialConsultationCount)

            expect.soft(afterResetConsultationCardCount, `After Filter Reset: Consultation Card Mismatch`).toBe(initialConsultationCardCount)

        }

    }

    async selectConsultation(consultationName: string) {
        
        const consultation = this.consultationName.getByText(consultationName, {exact: true});

        await consultation.click();
            
    }

}