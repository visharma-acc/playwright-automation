const {expect}= require('@playwright/test');

class DashboardPage{
    constructor(page){
        this.page = page;
        this.cartHeaderButton = page.locator("button[routerlink='/dashboard/cart']");
    this.productCards = page.locator('.card-body');
    }

    async verifyDashboardPage() {
    // Verify URL contains /dashboard and the Cart navigation button is visible
    console.log("Verifying Dashboard Page");
    await expect(this.page).toHaveURL(/.*\/dashboard/);
    console.log("URL verified: " + this.page.url());
    await expect(this.cartHeaderButton).toBeVisible();
  } 

}
module.exports={DashboardPage};