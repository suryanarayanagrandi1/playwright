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

test('Ui Control', async ({browser, page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     const userName=page.locator('#username');
     const password=page.locator('#password');
    const signIn=page.locator('#signInBtn');
    const doumentLink=page.locator("[href*='documents-request']");
    await page.locator('.radiotextsty').last().click();
    await page.locator('#okayBtn').click();
    console.log( await page.locator('.radiotextsty').last().isChecked());
    await expect(page.locator('.radiotextsty').last()).toBeChecked();

    
    
    const dropdown= page.locator('select.form-control');
    console.log(dropdown);
    await dropdown.selectOption('consult')

    await userName.fill('rahulshettyacademy');
    await password.fill('learning');
    await page.locator('#terms').click();
    console.log( await page.locator('#terms').isChecked());
    await expect(page.locator('#terms')).toBeChecked();
    await page.locator('#terms').uncheck();
    console.log( await page.locator('#terms').isChecked());
    expect(await page.locator('#terms').isChecked()).toBeFalsy();
    expect(doumentLink).toHaveAttribute('class','blinkingText');

    //await page.pause();
    
});

test('Child Window Handling', async ({browser})=>
{
    const context=await browser.newContext();
    const page=await context.newPage();
    const userName=page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink=page.locator("[href*='documents-request']");

    const [newPage] = await Promise.all([
    context.waitForEvent('page'),//listening for new page event
    documentLink.click(),// new page will be opened

    ]) 
    const text=await newPage.locator('.red').textContent();

    console.log(text);
    const arrayText=text.split('@');
    const domainName=arrayText[1].split(' ')[0];
    console.log(domainName);
    await userName.fill(domainName);
    console.log(await userName.inputValue());
    //await page.pause();
});


