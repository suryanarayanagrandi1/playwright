const {test, expect}=require('@playwright/test')

test('Practice Assignment 1', async({browser, page})=>
{
    const userName=page.locator('#userEmail');
    const products=page.locator('.card-body');
    const password=page.locator('#userPassword');
    const loginBtn=page.locator('#login');
    const username='grandi516@gmail.com';
    const pwd='Surya@123';
    const productName='ADIDAS ORIGINAL';
   
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await userName.fill(username);
    await password.fill(pwd);
    await loginBtn.click();
    
    //await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').first().waitFor();
    const titles=await page.locator('.card-body b').allTextContents();
    console.log(titles);
    const productCount= await page.locator('.card-body').count();
    for(let i=0;i<productCount;i++)
    {
        if(await products.nth(i).locator('b').textContent()===productName)
        {
            await products.nth(i).locator('text= Add To Cart').click();
            break;
        }
    }

    await page.locator('[routerlink*="cart"]').click();
    await page.locator('div li').first().waitFor();
    expect(await page.locator('h3:has-text("ADIDAS ORIGINAL")').isVisible()).toBeTruthy();

    // const cartProducts=await page.locator('.cartSection h3').allTextContents();
    // const cartProductsCount= await page.locator('.cartSection h3').count();
    // console.log(cartProducts);
    // for(i=0; i<cartProductsCount ;i++)
    // {
    //     if(cartProducts[i]===productName)
    //     {
    //         console.log("Product is present in the cart:"+cartProducts[i]);
    //          expect(cartProducts===productName).toBeTruthy();
    //         break;
    //     }
    // }
    
    // expect(cartProducts===productName).toBeTruthy();
    // await page.pause();


}
);
