import {expect, test} from '@playwright/test';
import RegisterPage from '../registerPage';
import HomePage from '../homePage';
import LoginPage from '../loginPage';
import ApplePage from '../applePage';
import { time } from 'console';



const email = "hajiakhter03@example.com";
const password = "Password123";
test.describe.configure({ mode: 'serial' });
test.describe("Page object test demo", () => {

    test("Register test_01", async ({page,baseURL}) => {

    const registerPage = new RegisterPage(page);
    await page.goto(`${baseURL}route=account/register`);
    await registerPage.enterFirstName("Haji");
    await registerPage.enterLastName("Akhter");
    await registerPage.enterEmail(email);
    await registerPage.enterTelephone("1234567890");
    await registerPage.enterPassword(password);
    await registerPage.enterConfirmPassword(password);
    expect(await registerPage.isSubscribeChecked()).toBeTruthy();
    await registerPage.clickTermsAndConditions();
    await registerPage.clickContinueToRegister();

});

test("Login test_02", async ({page,baseURL}) => {

    const loginPage = new LoginPage(page);
    await page.goto(`${baseURL}route=account/login`);
    await loginPage.enterEmail(email);
    await loginPage.enterPassword(password);
    await loginPage.clickLoginButton();
    expect(await page.title()).toBe('My Account');
});

test("Add to cart test_03", async ({page,baseURL}) => {
     const loginPage = new LoginPage(page);
     const homePage = new HomePage(page);
    const applePage = new ApplePage(page);
    await page.goto(`${baseURL}route=account/login`);
    await loginPage.login(email, password);
    await applePage.navigateToApplePage();
    await applePage.addFirstProductToCart();
    await applePage.isToastDisplayed();
    



});


});