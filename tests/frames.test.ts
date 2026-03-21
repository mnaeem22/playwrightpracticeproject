import {test, expect} from '@playwright/test';

test("frame test",async({page}) => {
    await page.goto("https://www.letcode.in/frame");
    const allframes = page.frames();
    console.log("Number of frames:", allframes.length);
    const myframe = page.frameLocator("#firstFr");
   // console.log("I got my frame",   myframe);
   // await myframe?.fill("#fname", "Muhammad");
   //await myframe?.fill("#lname", "Ahmad");
       await myframe.locator("[name=fname]").fill("Muhammad");
    await myframe.locator("[name=lname]").fill("Ahmad");
    const successMessageText = await myframe.locator("p.title.has-text-info").textContent();
    //console.log("Text content:", text);
    expect(successMessageText).toContain("You have entered Muhammad Ahmad");

   
   // expect (await myframe.locator("[class=has-text-info]").textContent()).toContain("You have entered");
   //await expect(myframe.locator(".has-text-info")).toHaveText("You have entered");
    await page.waitForTimeout(3000);


})

test.only("frame test 2",async({page}) => {
    await page.goto("https://www.letcode.in/frame");
    const allframes = page.frames();

    const frame = page.frameLocator("#firstFr")
    await frame.locator("input[name=fname]").fill("Muhammad");
    await frame.locator("input[name=lname]").fill("Ahmad");

    const myInnerFrame = frame.frameLocator("iframe[src=innerframe]");
    await myInnerFrame.locator("input[name=email]").fill("muhammadahmad@gmail.com");

})
