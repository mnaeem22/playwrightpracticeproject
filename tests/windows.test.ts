import { test, expect, Page } from "@playwright/test";

test ("Interact with multiple windows", async({page}) => {
    await page.goto("https://www.testmuai.com/selenium-playground/window-popup-modal-demo/");
    console.log(page.url());
const [popup] = await Promise.all([
        page.waitForEvent("popup"),
        page.click("text=Follow on Twitter")  
    ]);

    console.log(popup.url());
});

test.only ("Interact with multiple popup windows", async({page}) => {
    await page.goto("https://www.testmuai.com/selenium-playground/window-popup-modal-demo/");
    
    
const [multiepopup] = await Promise.all([
        page.waitForEvent("popup"),
        page.click("#followboth")  
    ])
        await multiepopup.waitForLoadState();
        const pages =  multiepopup.context().pages();
        console.log("Number of pages:", pages.length);
        
        pages.forEach(tab => {
            console.log(tab.url());
        });

          let facebookPage: Page | undefined;
        
        let index;
        for(index= 0; index < pages.length; index++){
            if(pages[index].url().includes("facebook")){
                facebookPage = pages[index];
                break;
            }
        }
        
        if(facebookPage){
            await facebookPage.waitForLoadState();
            const text = await facebookPage.textContent("//h1")
            console.log(text)
        }
    });    


    