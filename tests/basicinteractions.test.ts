import { test, expect } from '@playwright/test';

test("Sum", async ({ page }) => {

    await page.goto("https://www.lambdatest.com/selenium-playground/simple-form-demo");

    const sum1Input = page.locator("#sum1");
    const sum2Input = page.locator("#sum2");
    const getValuesButton = page.locator("//button[normalize-space()='Get Sum']");


    let num1 = 121;
    let num2 = 546;
    await sum1Input.scrollIntoViewIfNeeded();
    await sum1Input.fill(num1.toString());
    await sum2Input.fill(num2.toString());
    //await page.waitForTimeout(5000);

    await getValuesButton.click();
    const result = page.locator("#addmessage");
    console.log(await result.textContent()+" is the browser page result");
    let expectedSum = num1 + num2;
    console.log(expectedSum.toString()+" is the expected sum");

   // await expect(result).toHaveText(""+ expectedSum);
});

test("Checkbox", async ({ page }) => {

     // Navigate to the checkbox demo page
  await page.goto('https://www.testmuai.com/selenium-playground/checkbox-demo/');
// Locate the single checkbox by ID
  const singleCheckBox = page.locator("//input[@letxxpath='letX']");

  // Verify that the checkbox is initially unchecked
  await expect(singleCheckBox).not.toBeChecked();

  // Check the checkbox
  await singleCheckBox.check();

  // Verify that the checkbox is now checked
  await expect(singleCheckBox).toBeChecked();

  // Optional: Uncheck the checkbox to reset
  await singleCheckBox.uncheck();
  await expect(singleCheckBox).not.toBeChecked();
});