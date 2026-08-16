# CrossBrowser-Responsive-Testing-Framework

Company-level Cypress automation framework demonstrating cross-browser and
responsive testing of a complete e-commerce checkout flow across multiple
screen sizes (mobile, tablet, desktop), with a reusable custom command
library and a GitHub Actions CI/CD pipeline.

## Tech & Concepts Used
- Page Object Model (POM) — LoginPage.js, ProductsPage.js, CartPage.js, CheckoutPage.js (reusable components)
- Custom Commands Library — loginAsStandardUser, shouldBeOnProductsPage, addProductsToCart, completeCheckout, setViewport
- Fixtures (data-driven testing) — viewports.json drives the same tests across mobile/tablet/desktop
- Responsive Testing — cy.viewport() switches screen size per test
- Cross-Browser Testing — run scripts target Chrome, Firefox, and Edge
- CI/CD Integration — .github/workflows/cypress.yml runs the suite automatically on every push

## Viewports Covered
- mobile: 375x667 (iPhone SE-like)
- tablet: 768x1024 (iPad-like)
- desktop: 1280x800

## Cross-Browser Runs
```
npm run cy:run:chrome
npm run cy:run:firefox
npm run cy:run:edge
```

## Setup
1. npm install
2. npm run cy:open
3. Or headless: npm run cy:run

## Notes
- Base URL used: https://www.saucedemo.com
- The GitHub Actions workflow automatically installs dependencies and runs the full suite headlessly on every push/pull request to main.

