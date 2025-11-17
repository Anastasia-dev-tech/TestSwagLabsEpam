# Task description
This project contains automated end-to-end tests for the SauceDemo login functionality using WebdriverIO framework with Mocha and Chai assertion library.

# Project structure
EPAM-TASK/
├── node_modules/
├── test/
│   ├── pageobjects/
│   │   ├── dashboard.page.js
│   │   └── login.page.js
│   └── specs/
│       └── login.test.js
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
└── wdio.conf.js

# Test coverage
UC-1: Empty Credentials Validation

Purpose: Verify that the login form displays an appropriate error message when no credentials are provided
Expected Result: "Username is required" error message is displayed

UC-2: Password Required Validation

Purpose: Verify that the login form displays an error when only username is provided without password
Test Cases: Tests with multiple username variations (valid, random, test users)
Expected Result: "Password is required" error message is displayed

UC-3: Successful Login Validation

Purpose: Verify successful login with valid credentials for multiple user types
Test Users:

standard_user
problem_user
performance_glitch_user
error_user
visual_user

Expected Result: User is redirected to the Products dashboard page

# Technology stack
Test Framework: WebdriverIO (v9.20.0)
Test Runner: Mocha (v9.20.0)
Assertion Library: Chai (v6.2.1)
Browsers: Firefox, Microsoft Edge
Design Pattern: Page Object Model (POM)

# Configuration
Max Instances: 2 parallel instances per browser
Browsers: Firefox and Microsoft Edge with insecure certificates accepted
Timeout: 60 seconds for test execution
Connection Retry: 3 attempts with 120-second timeout
Log Level: Info

# Prerequisites
Node.js installed
npm 

# Installation
npm install

# Running tests

Run all tests
npm test

# Or using WebdriverIO directly
npm run wdio

# Page Objects

## LoginPage
- Methods:
  - `open()` - Navigate to the login page
  - `login(username, password)` - Perform login action
  - `getError()` - Retrieve error message text
- Elements:
  - `username` - Username input field
  - `password` - Password input field
  - `loginBtn` - Login button
  - `errorMsg` - Error message container

## DashboardPage
- Methods:
  - `getPageTitle()` - Get page title text
  - `isDashboardDisplayed()` - Check if dashboard is visible
- Elements:
  - `pageTitle` - Dashboard page title
  - `inventoryContainer` - Product inventory container

## Test Reporting
Tests generate detailed console logs showing:
- Test case execution flow
- Input values used
- Expected vs actual results
- Error messages captured

## Best Practices Implemented
- Page Object Model for maintainability
- Data-driven testing approach
- Descriptive test case naming
- Comprehensive logging for debugging
- Separation of test logic and page interactions

## Git Configuration
The following are excluded from version control:
- `node_modules/`
- `.env` files
- `.DS_Store` (macOS system files)
