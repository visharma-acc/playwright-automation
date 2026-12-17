const{test,expect}=require('@playwright/test');
const { IndexPage } = require('../pages/IndexPage');

test.describe('E-Commerce Application Tests', () => {
  /** @type {IndexPage} */
  let indexPage;

  test.beforeEach(async ({ page }) => {
    indexPage = new IndexPage(page);
    let URL='https://rahulshettyacademy.com/client';
    // let email='anshika@gmail.com';
    // let password='Iamking@000';
    let email=process.env.USER_EMAIL;
    let password=process.env.USER_PASSWORD;
    await indexPage.loginPage.login(URL, email, password);
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      console.log(`Test "${testInfo.title}" failed on URL: ${page.url()}`);
    }
  });

  test('Verify user lands on the dashboard after login', async () => {
    await indexPage.dashboardPage.verifyDashboardPage();
  });
});