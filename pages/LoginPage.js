

class LoginPage{
    constructor(page){

        this.page = page;
        this.emailInput = page.locator("#userEmail");
        this.passwordInput = page.locator("#userPassword");
        this.loginButton = page.locator("#login");
    }

   async login(URL,email,password)
    {   
   await this.page.goto(URL);
   await this.emailInput.fill(email);
   await this.passwordInput.fill(password);
   await this.loginButton.click();
   console.log("Clicked on login button");
    }


}
module.exports = {LoginPage};