# Playwright Automation Framework

## Overview

This repository contains an end-to-end test automation framework built using **Playwright with TypeScript**.

The framework is designed to automate and validate web application functionalities, ensuring application reliability, consistency, and quality through automated test execution.

## Tech Stack

- **Automation Tool:** Playwright
- **Programming Language:** TypeScript
- **Test Runner:** Playwright Test
- **Browser:** Chromium, Firefox, Webkit
- **Assertions:** Playwright Expect
- **Reporting:** Playwright HTML Reporter

## Project Structure

Project/
│
├── pages/
│   └── customerSite/
│       └── consultationsPage.ts
|       └── ePujaPage.ts
|       └── homePage.ts
|       └── loginPage.ts
|       
├── tests/
│   └── customerSite/
│       └── consultationsPage-test.spec.ts
|       └── ePujaPage-test.spec.ts
|       └── homePagePage-test.spec.ts
|       └── loginPage-test.spec.ts
│
├── test-data/
|   └── consultationsPageTestData.json
|   └── ePujaPageTestData.json
│
├── playwright-report/
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── readme.md

## Prerequisites

Before running the automation scripts, ensure the following are installed:

- Node.js
- npm (Node Package Manager)
- Visual Studio Code (recommended)
- Git

## Installation

**1. Clone the repository**

```bash
git clone <YOUR_REPOSITORY_URL>
```

**2. Navigate to the project directory**

```bash
cd <PROJECT_DIRECTORY>
```

**3. Install dependencies**

```bash
npm install
```

**4. Install Playwright browsers**

```bash
npx playwright install
```

## Running Tests

**Run all test cases**

```bash
npx playwright test
```

**Run tests in headed mode**

```bash
npx playwright test --headed
```

**Run a specific test file**

```bash
npx playwright test tests/customerSite/consultationsPage-test.spec.ts
```

**Run tests in debug mode**

```bash
npx playwright test --debug
```

**Run tests in a specific browser**

```bash
npx playwright test --project=chromium
```

## Test Reports

After test execution, generate and view the HTML report using:

```bash
npx playwright show-report
```

The HTML report provides information about:

- Passed test cases
- Failed test cases
- Execution duration
- Error details
- Test execution steps
- Screenshots and traces (when configured)

## Framework Features

- Page Object Model (POM) implementation.
- Reusable page-level methods.
- Automated UI validation.
- Soft assertions using Playwright Expect.
- Positive and negative scenario validation.
- Dynamic element handling.
- Filter functionality validation.
- Login and non-login test execution.
- Browser-based automated testing.
- HTML test reporting.

## Configuration

The Playwright configuration is maintained in:

```text
playwright.config.ts
```

This file contains the test execution settings, browser configuration, test directory, timeout settings, and reporting configuration.

## Notes

- Ensure the application is accessible before executing the test cases.
- Update the application URL and test data according to the testing environment.
- Keep credentials and other sensitive information outside the repository.
- Do not commit `node_modules`, test results, or generated reports unless specifically required.

## Author

Created and maintained by Arunachalam V (https://github.com/arunachalam-sumeru-1149)


**Happy Testing!**