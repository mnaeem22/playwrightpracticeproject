import { chromium, expect, Page } from "@playwright/test";

export async function login(page: Page) {

    await page.goto("https://ecommerce-playground.lambdatest.io/");
    await page.hover("//a[@data-toggle='dropdown']//span[contains(.,'My account')]")
    await page.click("text=Login")
    await page.fill("input[name='email']", "mnaeem@gmail.com")
    await page.fill("input[name='password']", "Password123")
    await page.click("input[value='Login']")

    await page.waitForTimeout(3000);
    await expect(page).toHaveURL("https://ecommerce-playground.lambdatest.io/index.php?route=account/account")


}
    
