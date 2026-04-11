import { Page } from '@playwright/test';
export default class HomePage {

    constructor (public page: Page) {}

    clickOnSpecialHotMenu(){
        this.page.locator(`xpath=//span[contains(text(),'Mega Menu')]`).hover();
        this.page.locator(`xpath=//a[contains(text(),'Apple')]`).click();



    }

}