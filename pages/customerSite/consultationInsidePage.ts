import {Page, Locator, expect} from '@playwright/test'
import consultationInsidePageTestData from '../../test-data/consultationInsidePageTestData.json'

export class ConsultationInsidePage {

    readonly page: Page
    readonly jvaLogo: Locator
    readonly consultationInsidePageConsultationText: Locator
    readonly availbilityDateCard: Locator
    readonly availbilityDateButton: Locator
    readonly expertList: Locator
    readonly expertCard: Locator
    readonly timeSlotsList: Locator
    readonly timeSlotsCard: Locator
    readonly bookNowButton: Locator
    

    constructor(page: Page) {
        
        this.page = page
        this.jvaLogo = page.locator('//a[@class="flex items-center"]')
        this.consultationInsidePageConsultationText = page.locator('//h1[@class="text-brand-dark mb-4 font-serif text-3xl leading-tight font-bold lg:text-5xl"]')
        this.availbilityDateCard = page.locator('(//div[@class="flex items-center gap-x-2 overflow-x-auto"])[2]')
        this.availbilityDateButton = this.availbilityDateCard.locator('button');
        this.expertList = page.locator('(//div[@class="flex max-h-[250px] flex-col gap-y-2 overflow-y-auto"])[2]')
        this.expertCard = this.expertList.locator(":scope > div")
        this.timeSlotsList = page.locator('(//div[@class="flex gap-x-2 overflow-x-auto pb-2"])[2]')
        this.timeSlotsCard = this.timeSlotsList.locator('button')
        this.bookNowButton = page.locator('(//span[@class="text-xs"])[2]')

    }

    async getConsultationInsidePageConsultationText() {

        const text = await this.consultationInsidePageConsultationText.textContent()

        return text?.trim()
    
    }

    async checkAvailbilityAndSelectDate() {

        if(await this.availbilityDateCard.isVisible()){

            await this.availbilityDateButton.first().click()

        } else {

            console.log("No available dates are available for this Consultation")
        }

    }

    async selectExpert() {

        if(await this.expertList.isVisible()){

            await this.expertCard.first().click()

        } else {

            console.log("No expert cards are available for this Consultation")
        }

    }
    
    async selectTimeSlots() {

        if(await this.timeSlotsList.isVisible()){

            await this.timeSlotsCard.first().click()

        } else {

            console.log("No time slots are avaliable for this Consultation")
        }

    }

    async clickBookNowButton() {

        await this.bookNowButton.click()
        
    }

}