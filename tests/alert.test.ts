import {test,expect} from "@playwright/test";

/* test("Alert handling",async({page}) => {
    await page.goto("https://www.lambdatest.com/selenium-playground/javascript-alert-box-demo");
 
    page.on("dialog", async (alert) => {

        const text =  alert.defaultValue();
        console.log(text);
        //alert.accept();
        alert .dismiss();
}    
    )

      await page.pause();   // Execution stops here

await page.locator("xpath=(//button[@type='button'][normalize-space()='Click Me'])[2]").click();

  // Validate message
  await expect(page.locator('#confirm-demo')).toHaveText('You pressed Cancel!');
}); */

/*import { test, expect, Page, Dialog } from '@playwright/test';

test('Alert handling', async ({ page }: { page: Page }) => {

  await page.goto('https://www.lambdatest.com/selenium-playground/javascript-alert-box-demo');

  // Handle dialog
  page.on('dialog', async (dialog: Dialog) => {
    console.log(dialog.message());
    await dialog.dismiss();   // Click Cancel
  });

  // Click the second "Click Me" button
  await page.locator("xpath=(//button[@type='button'][normalize-space()='Click Me'])[2]").click();

  // Validate message
  await expect(page.locator('#confirm-demo')).toHaveText('You pressed Cancel!');
});*/

// test("Alert handling",async({page}) => {
//     await page.goto("https://www.lambdatest.com/selenium-playground/javascript-alert-box-demo");

//     page.on("dialog", async (alert) => {

//         const text =  alert.defaultValue();
//         console.log(text);
//         alert.accept("Naeem");
        
// }
//     )

//       await page.pause();   // Execution stops here

// await page.locator("button:has-text('Click Me')").nth(2).click();

//   // Validate message
//   await expect(page.locator('#confirm-demo')).toHaveText('You pressed Cancel!');
// });

test("Bootstrap Alert handling",async({page}) => {
    await page.goto("https://www.lambdatest.com/selenium-playground/bootstrap-modal-demo");
    await page.click("(//button[text()='Launch modal'])[1]");
    await page.waitForTimeout(3000);
    await page.click("(//button[text()='Save changes'])[1]");
    await page.waitForTimeout(3000);

 
});