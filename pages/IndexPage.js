const {LoginPage} = require('../pages/LoginPage');
const {DashboardPage} = require('../pages/DashboardPage');

class IndexPage{
    constructor(page){
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
    }
}
module.exports = {IndexPage};   