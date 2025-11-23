const {test, expect}=require('@playwright/test')

test('Practice Assignment 1', async({browser, page})=>
{
    const userName=page.locator('#userEmail');
    const password=page.locator('#userPassword');
    const loginBtn=page.locator('#login');
   
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await userName.fill('grandi516@gmail.com');
    await password.fill('Surya@123');
    await loginBtn.click();
    
    //await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').first().waitFor();
    const cardTitles=await page.locator('.card-body b').allTextContents();
    
    console.log(cardTitles);

}
);
