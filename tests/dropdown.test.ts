import {test} from "@playwright/test";

test("handling dropdown",async({page}) => {
    await page.goto("https://www.testmuai.com/selenium-playground/select-dropdown-demo/");
    await page.selectOption("#select-demo",{
    //    label:"Monday"
    //value:"Friday"
    index: 2
    })
    await page.waitForTimeout(3000)
    

    await page.selectOption("#multi-select",[
        {
            label:"Texas"
    },{
        value:"Florida"
    },{
        index: 2
    }

    ])
    
})
test.only("Bootstrap Dropdown",async({page}) => { 
    await page.goto("https://phppot.com/demo/dropdown-with-search-using-jquery/");
    //await page.click("//span[@id='select2-country-container']");
    await selectCountry("Denmark");
    await selectCountry("India");
    await page.waitForTimeout(3000)
    
    async function selectCountry(countryName:string){
    await page.click("//span[@id='select2-country-container']");
    await page.locator("ul#select2-country-results"),{
        has: page.locator("li",{
            hasText:countryName
        }).click()
    }
}
 
});