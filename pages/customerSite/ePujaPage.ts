import {Page, Locator, expect} from '@playwright/test'
import ePujaPageTestData from '../../test-data/ePujaPageTestData.json'
import { error } from 'node:console'

export class EPujaPage {

    readonly page: Page
    readonly jvaLogo: Locator
    readonly ePujaPageHeaderText: Locator
    readonly ePujaCount: Locator
    readonly dayEPujaCount: Locator
    readonly ePujaName: Locator
    readonly ePujaDescription: Locator
    readonly ePujaDetailsButton: Locator
    readonly offerButton: Locator
    readonly aboutPujaTextTitle: Locator
    readonly experienceAuthTextTitle: Locator
    readonly pujaSignificanceTextTitle: Locator
    readonly homaSignificanceTextTitle: Locator
    readonly howArePujaTextTitle: Locator
    readonly whyChooseTextTitle: Locator
    readonly howItWorksTextTitle: Locator
    readonly faqTextTitle: Locator
    readonly faqQuestions: Locator
    readonly faqAnswers: Locator


    constructor(page: Page) {
        
        this.page = page
        this.jvaLogo = page.locator('//a[@class="flex items-center"]')
        this.ePujaPageHeaderText = page.locator('.noto-serif-display.z-50')
        this.ePujaCount = page.locator("//span[@class='text-sm text-[#64748B]']")
        this.dayEPujaCount = page.locator("//span[@class='mt-1 text-[11px] text-white/75']")
        this.ePujaName = page.locator("//a[@class='rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3bd29]']")
        this.ePujaDescription = page.locator(".line-clamp-2")
        this.ePujaDetailsButton = page.locator("//a[@class='rounded-sm text-sm font-semibold text-[#0C3278] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3bd29]']")
        this.offerButton = page.locator("//button[text()='Offer']")
        this.aboutPujaTextTitle = page.locator(".text-2xl.font-semibold")
        this.experienceAuthTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[1]")
        this.pujaSignificanceTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[2]")
        this.homaSignificanceTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[3]")
        this.howArePujaTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[4]")
        this.whyChooseTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[5]")
        this.howItWorksTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[6]")
        this.faqTextTitle = page.locator("(//h3[@class='text-xl font-semibold'])[7]")
        this.faqQuestions = page.locator(".items-start.justify-between.gap-4.rounded-md")
        this.faqAnswers = page.locator("//div[@class='pt-0 pb-4 text-sm text-black md:text-base']")
        
    }

    async getEPujaPageHeaderText() {

        const text = await this.ePujaPageHeaderText.textContent()

        return text?.trim()
    
    }

    async getTotalEPujaCount() {

        const actualContent = await this.ePujaCount.textContent()

        const ePujaCount = Number(actualContent?.match(/\d+/)?.[0])

        return ePujaCount

    }

    async compareDayEPujaCountAndEPujaCount() {

        const ePujaCount = await this.ePujaCount.textContent()

        const dayEPujaCount = await this.dayEPujaCount.textContent()

        if(dayEPujaCount !== ePujaCount)

            throw new Error("EPuja Count Mismatch")
        
    }

    async validateAllEPujaIsDisplayed() {

        const expectedCount = await this.getTotalEPujaCount()

        expect.soft(expectedCount).not.toEqual(0)

        await expect.soft(this.ePujaName).toHaveCount(expectedCount)

        await expect.soft(this.ePujaDescription).toHaveCount(expectedCount)

        await expect.soft(this.ePujaDetailsButton).toHaveCount(expectedCount)

        await expect.soft(this.offerButton).toHaveCount(expectedCount)

    }

    async getAboutPujaTextTitle() {

        const text = await this.aboutPujaTextTitle.textContent()

        return text?.trim()
    }

    async getExperienceAuthTextTitle() {

        const text = await this.experienceAuthTextTitle.textContent()

        return text?.trim()
    }

    async getPujaSignificanceTextTitle() {

        const text = await this.pujaSignificanceTextTitle.textContent()

        return text?.trim()
    }
    
    async getHomaSignificanceTextTitle() {

        const text = await this.homaSignificanceTextTitle.textContent()

        return text?.trim()
    }

    async getHowArePujaTextTitle() {

        const text = await this.howArePujaTextTitle.textContent()

        return text?.trim()
    }

    async getWhyChooseTextTitle() {

        const text = await this.whyChooseTextTitle.textContent()

        return text?.trim()
    }

    async getHowItWorksTextTitle() {

        const text = await this.howItWorksTextTitle.textContent()

        return text?.trim()
    }
    
    async getFaqTextTitle() {

        const text = await this.faqTextTitle.textContent()

        return text?.trim()
    }

    async validateAllFAQIsDisplayed() {

        const expectedFAQCount = ePujaPageTestData.expectedFAQCount.number

        await expect.soft(this.faqQuestions).toHaveCount(expectedFAQCount)
        await expect.soft(this.faqAnswers).toHaveCount(expectedFAQCount)

    }


}