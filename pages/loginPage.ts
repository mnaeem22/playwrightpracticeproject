import { Page } from '@playwright/test';

export default class LoginPage {

    constructor(public page: Page) {
    }

    async login(email: string, password: string) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

    async enterEmail(emailaddress: string) {
        await this.page.locator('#input-email').fill(emailaddress);
    }

    async enterPassword(password: string) {
        await this.page.locator('#input-password').fill(password);
    }

    async clickLoginButton() {
        await this.page.locator('//input[@value="Login"]').click();
        await this.page.waitForURL('**account/account');
    }

  
}