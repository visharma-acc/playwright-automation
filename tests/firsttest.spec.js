import {test,expect} from '@playwright/test';

test('test',async({page})=>{
  const email = "anshika@gmail.com";
   const productName = 'zara coat 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Iamking@000");
   await page.locator("#login").click();
   await page.waitForLoadState('networkidle');
   await expect(page.locator(".card-body b")).toHaveCount(8);
   await page.locator(".card-body b").first().waitFor();
   const titles=await page.locator(".card-body b").allTextContents();
   console.log(titles);

    
});

test('Add Product to Cart and place order',async({page})=>{
  const email = "anshika@gmail.com";
   const productName = 'ADIDAS ORIGINAL';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill( "Iamking@000");
   await page.locator("#login").click();

const productTitle = page.locator(`//div[@class='card-body']//b[text()='${productName}']`);
const addToCartBtn = productTitle.locator("xpath=./ancestor::div[@class='card-body']//button[text()=' Add To Cart']");
await expect (productTitle).toHaveText(productName,{timeout:5000});
await addToCartBtn.click();
// go to cart page
await page.locator("//button[@routerlink='/dashboard/cart']").click();
const cartProductTitle = page.locator(`//div[@class='cartSection']//h3[text()='${productName}']`);
await expect (cartProductTitle).toHaveText(productName,{timeout:5000});
const checkoutBtn = page.locator("//button[text()='Checkout']");
await checkoutBtn.click();
await page.locator("//input[@placeholder='Select Country']").pressSequentially("ind",{delay:100});
const countryOption = page.locator("//button[contains(@class,'ta-item') and normalize-space()='India']");
await expect (countryOption).toBeVisible({timeout:5000});
await countryOption.click();
await page.locator("//a[normalize-space()='Place Order']").click();
const orderConfirmation = page.locator("//h1[text()=' Thankyou for the order. ']");
await expect (orderConfirmation).toBeVisible({timeout:5000});
});

test.only('updates the preferred color scheme when emulated', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect
    .poll(() => page.evaluate(() => window.matchMedia('(prefers-color-scheme: dark)').matches))
    .toBe(true);

  await page.emulateMedia({ colorScheme: 'light' });
  await expect
    .poll(() => page.evaluate(() => window.matchMedia('(prefers-color-scheme: light)').matches))
    .toBe(true);
});

