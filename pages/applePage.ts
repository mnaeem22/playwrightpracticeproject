import { Page,expect  } from '@playwright/test';
import { strict } from 'assert';

export default class ApplePage {

    constructor(public page: Page) { }

    async navigateToApplePage() {
        await this.page.locator("//span[contains(text(),'Mega Menu')]").hover();
        //await this.page.locator("//a[contains(text(),'Apple')]").click();
        await this.page.locator("//a[normalize-space()='Apple']").click();

    }

    async addFirstProductToCart() {
        await this.page.hover("//div[@class='image']/a",{
            strict:false
        })
        await this.page.locator("//button[@title='Add to Cart']").nth(0).click();

    }

    async isToastDisplayed(){
        //const toast = await this.page.locator("//a[.='View Cart']").waitFor({state:'visible'});
        //return toast;
        await expect(this.page.getByRole('link', { name: 'View Cart' }))
        .toBeVisible();

    }
}