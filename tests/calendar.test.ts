import { test} from "@playwright/test";
import moment from 'moment';

test("Calendar test", async({page}) => {
    await page.goto("https://www.testmuai.com/selenium-playground/bootstrap-date-picker-demo/");
    let date = "1994-12-09";
    await page.fill("id=birthday", date);
    await page.waitForTimeout(3000);
})

  
test.only("Calendar demo using moment", async ({ page }) => {
    await page.goto("https://www.tutorialspoint.com/selenium/practice/date-picker.php");

    
    
    
    await selectMonthDate(17, "February");

    await page.reload();

    await selectMonthDate(14, "April");

        await page.reload();

    await selectMonthDate(21, "March");

    await page.waitForTimeout(1000); // Wait for the dropdown to update




    async function selectMonthDate(date:number, datetoSelect:string) {
        await page.click("#datetimepicker1");
     
        const calendar = page.locator('.flatpickr-calendar:visible');
             const monthDropdown = await calendar.locator('.flatpickr-monthDropdown-months');
     
        const currentMonth = moment().format("MMMM");
        console.log("Current month: " + currentMonth);

        const isBefore = moment(datetoSelect, 'MMMM').isBefore(moment(currentMonth, 'MMMM'));
        console.log(isBefore);


        if (isBefore) {
            console.log("Selecting previous month");
            await calendar.locator('.flatpickr-prev-month').click();
        } else {
            console.log("Selecting next month");
            await calendar.locator('.flatpickr-next-month').click();
        }

        monthDropdown.selectOption({ label: datetoSelect });
        await calendar.locator(`.flatpickr-day:not(.nextMonthDay):not(.prevMonthDay):has-text("${date}")`).click();
    }
});





// async function selectMonth(page: Page, monthName: string) {

//     // Target ONLY visible dropdown (important fix)
//     const monthDropdown = page.locator(".flatpickr-monthDropdown-months:visible");

//     // Wait for it to be visible
//     await monthDropdown.waitFor();

//     // Select month
//     await monthDropdown.selectOption({ label: monthName });
// }