import { test,expect } from '../../base/pomFixture';
import * as data from '../../test-data/addToCart-testdata.json';

// test.use({
//     browserName: 'firefox',
// });


test.describe.configure({ mode: 'serial' });
test.describe("Page object test demo", () => {

    test("Register test_01", async ({page,baseURL,registerPage}) => {
    await page.goto(`${baseURL}route=account/register`);
    await registerPage.enterFirstName(data.firstName);
    await registerPage.enterLastName(data.lastName);
    await registerPage.enterEmail(data.email);
    await registerPage.enterTelephone(data.phone);
    await registerPage.enterPassword(data.password);
    await registerPage.enterConfirmPassword(data.password);
    expect(await registerPage.isSubscribeChecked()).toBeTruthy();
    await registerPage.clickTermsAndConditions();
    await registerPage.clickContinueToRegister();

});

test("Login test_02", async ({page,baseURL,loginPage}) => {
    await page.goto(`${baseURL}route=account/login`);
    await loginPage.enterEmail(data.email);
    await loginPage.enterPassword(data.password);
    await loginPage.clickLoginButton();
    expect(await page.title()).toBe('My Account');
});

test("Add to cart test_03", async ({page,baseURL,loginPage,applePage}) => {
    await page.goto(`${baseURL}route=account/login`);
    await loginPage.login(data.email, data.password);
    await applePage.navigateToApplePage();
    await applePage.addFirstProductToCart();
    await applePage.isToastDisplayed();
    



});


});