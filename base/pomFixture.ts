import {test as baseTest} from '@playwright/test';
import RegisterPage from "../pages/registerPage";
import HomePage from '../pages/homePage';
import LoginPage from '../pages/loginPage';
import ApplePage from '../pages/applePage';

type pages = {
    registerPage: RegisterPage;
    homePage: HomePage;
    loginPage: LoginPage;
    applePage: ApplePage;

}

const testPages = baseTest.extend<pages>({

    registerPage: async ({page}: {page: any}, use) => {
        await use(new RegisterPage(page));
    },

    homePage: async ({page}: {page: any}, use) => {
        await use(new HomePage(page));
    },
    loginPage: async ({page}: {page: any}, use) => {
        await use(new LoginPage(page));
    },
    applePage: async ({page}: {page: any}, use) => {
        await use(new ApplePage(page));
    }   


})

export const test = testPages;
export const expect = test.expect;