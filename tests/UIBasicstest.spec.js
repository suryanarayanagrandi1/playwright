const {test, expect} = require('@playwright/test');



test('Browser Context First Playwright Test', async ({browser})=>
{
    //chrome - plugins
    

    const context=await browser.newContext();
    const page=await context.newPage();
    const userName=page.locator('#username');
    const signIn=page.locator('#signInBtn');
    const cardTitles=page.locator('.card-body a');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await userName.fill('rahulshetty');
    await page.locator('#password').fill('learning');
    await page.locator('#terms').click();
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password.");
    await userName.fill("");
    await userName.fill('rahulshettyacademy');

    await signIn.click();
     console.log(await cardTitles.first().textContent());
    const allTitles=await cardTitles.allTextContents();
    console.log(allTitles);
//https://rahulshettyacademy.com/client/#/auth/login


});

test.only('Ui Control', async ({browser, page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     const userName=page.locator('#username');
     const password=page.locator('#password');
    const signIn=page.locator('#signInBtn');
    await page.locator('.radiotextsty').nth(1).click();
    await page.locator('#okayBtn').click();
    const dropdown= await page.locator('select.form-control');
    console.log(dropdown);
    await dropdown.selectOption('consult')

    await userName.fill('rahulshettyacademy');
    await password.fill('learning');
    //await signIn.click();
    await page.pause();
    
    
});



