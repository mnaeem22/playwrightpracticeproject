import { test, expect } from "@playwright/test";

test("Generate and download file", async ({ page }) => {
     await page.goto("https://www.lambdatest.com/selenium-playground/generate-file-to-download-demo");
    await page.type("#textbox", "Like, Share, comment & subs");
    await page.click("id=create")
    const download = await Promise.all([
        page.waitForEvent("download"),
        page.click("id=link-to-download")
    ])
    const fileName = download[0].suggestedFilename()
    await download[0].saveAs(fileName);
    // const path = await download[0].path();
    // console.log(path);

});

test.only("Uplodad file", async ({ page }) => {  
    await page.goto("https://blueimp.github.io/jQuery-File-Upload/")
    await page.setInputFiles("input[type='file']", ["tests/uploadItems/bc1.jpg", "tests/uploadItems/bc2.jpg"])
    await page.waitForTimeout(3000)
})