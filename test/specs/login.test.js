
const LoginPage = require('../pageobjects/login.page');
const DashboardPage = require('../pageobjects/dashboard.page');
const expect = require('chai').expect;

describe('Login Form Tests', () => {
    
    beforeEach(async () => {
        await LoginPage.open();
        console.log('Test started: Navigated to SauceDemo login page');
    });

    // UC-1: Test Login form with empty credentials
    describe('UC-1: Empty credentials validation', () => {
        it('should show error when both fields are cleared after input', async () => {
            console.log('UC-1: Testing empty credentials');
            
            // Click login without entering any credentials
            await LoginPage.loginBtn.click();
            console.log('UC-1: Clicked Login button with empty fields');

            // Verify error message
            const errorMessage = await LoginPage.getError();
            console.log(`UC-1: Error message received: "${errorMessage}"`);
            
            expect(errorMessage).to.contain('Username is required');
            console.log('UC-1: Test passed - Username is required error displayed');
        });
    });

    // UC-2: Test Login form with only Username
    describe('UC-2: Password required validation', () => {
        const testData = [
            { username: 'standard_user', description: 'valid username' },
            { username: 'test_user', description: 'any username' },
            { username: 'random123', description: 'random username' }
        ];

        testData.forEach(({ username, description }) => {
            it(`should show error when password is cleared after input - ${description}`, async () => {
                console.log(`UC-2: Testing with ${description}: "${username}"`);
                
                // Type username only
                await LoginPage.username.setValue(username);
                console.log(`UC-2: Entered username: "${username}"`);

                // Click login without password
                await LoginPage.loginBtn.click();
                console.log('UC-2: Clicked Login button without password');

                // Verify error message
                const errorMessage = await LoginPage.getError();
                console.log(`UC-2: Error message received: "${errorMessage}"`);
                
                expect(errorMessage).to.contain('Password is required');
                console.log('UC-2: Test passed - Password is required error displayed');
            });
        });
    });

    // UC-3: Test Login form with valid credentials
    describe('UC-3: Successful login validation', () => {
        const validUsers = [
            { username: 'standard_user', password: 'secret_sauce' },
            { username: 'problem_user', password: 'secret_sauce' },
            { username: 'performance_glitch_user', password: 'secret_sauce' },
            { username: 'error_user', password: 'secret_sauce' },
            { username: 'visual_user', password: 'secret_sauce' }
        ];

        validUsers.forEach(({ username, password }) => {
            it(`should login successfully with user: ${username}`, async () => {
                console.log(`UC-3: Testing successful login with user: "${username}"`);
                
                // Login with valid credentials
                await LoginPage.login(username, password);
                console.log(`UC-3: Logged in with username: "${username}" and password: "${password}"`);

                // Verify dashboard title
                const pageTitle = await DashboardPage.getPageTitle();
                console.log(`UC-3: Page title received: "${pageTitle}"`);
                
                expect(pageTitle).to.equal('Products');
                console.log('UC-3: Test passed - Successfully logged in and dashboard displayed');

                // Additional verification
                const isDashboardVisible = await DashboardPage.isDashboardDisplayed();
                expect(isDashboardVisible).to.equal(true);
                console.log('UC-3: Dashboard inventory container is visible');
            });
        });
    });
});