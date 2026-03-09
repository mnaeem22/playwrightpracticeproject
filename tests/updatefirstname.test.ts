
import {test,expect} from "@playwright/test";
import { login } from "./utils/login";
test("Update profile",async({page}) => {
    await login(page);

    await page.click("//a[normalize-space()='Edit your account information']")
     await page.fill("input[name='lastname']", "Naeem Naseem")
     await page.click("input[value='Continue']")
     await page.waitForTimeout(3000)
     const successMessage = page.locator("//div[@class='alert alert-success alert-dismissible']")
     await expect(successMessage).toBeVisible()
     await expect(successMessage).toContainText("Success: Your account has been successfully updated.")
     
    await page.hover("//a[@data-toggle='dropdown']//span[contains(.,'My account')]")
    await page.click("text=Logout")
    await expect(page).toHaveURL("https://ecommerce-playground.lambdatest.io/index.php?route=account/logout")   

})