class LoginPage {
    get username() { return $('#user-name'); }      
    get password() { return $('#password'); }
    get loginBtn() { return $('#login-button'); }
    get errorMsg() { return $('//h3[@data-test="error"]'); }

    async open() {
        await browser.url('https://www.saucedemo.com/');
    }

    async login(user, pass) {
        if(user) await this.username.setValue(user);
        if(pass) await this.password.setValue(pass);
        await this.loginBtn.click();
    }

    async getError() {
        return await this.errorMsg.getText();
    }
}

module.exports = new LoginPage();