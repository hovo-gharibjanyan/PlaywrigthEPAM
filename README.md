# PlaywrightEPAM

[![Playwright Tests](https://github.com/hovo-gharibjanyan/PlaywrigthEPAM/actions/workflows/playwright.yml/badge.svg)](https://github.com/hovo-gharibjanyan/PlaywrigthEPAM/actions/workflows/playwright.yml)

UI test automation for [Practice Software Testing](https://practicesoftwaretesting.com/) built with
[Playwright Test](https://playwright.dev/) and TypeScript (EPAM, Module 3: Playwright).

Specs are generated from the BDD scenarios written in Module 2 —
see [`features/practice_software_testing.feature`](features/practice_software_testing.feature).

## Automated scenarios (4)

| # | Rule | Scenario Outline | Spec | Examples |
|---|------|------------------|------|----------|
| 1 | Guest functionality on the products page | View product details | [`tests/view-product-details.spec.ts`](tests/view-product-details.spec.ts) | 3 |
| 2 | Guest functionality on the products page | Search for products by keyword | [`tests/search-products.spec.ts`](tests/search-products.spec.ts) | 3 |
| 3 | Guest functionality on the products page | Sort products | [`tests/sort-products.spec.ts`](tests/sort-products.spec.ts) | 6 |
| 4 | Guest functionality on a product details page | Add a product to the basket | [`tests/add-to-basket.spec.ts`](tests/add-to-basket.spec.ts) | 3 |

Every row of an `Examples:` table is a separate test (15 tests × 3 browsers = **45 runs**).
Each Gherkin step is reproduced with `test.step('Given …' / 'When …' / 'Then …')`, so the HTML report
reads like the feature file.

## Project structure

```
├── features/                 # BDD scenarios from Module 2 (source of truth)
├── pages/                    # Page Object Model
│   ├── BasePage.ts
│   ├── ProductsPage.ts
│   └── ProductDetailsPage.ts
├── test-data/
│   ├── json/                 # test data in JSON (one file per scenario + products.json)
│   └── testData.ts           # reads the JSON files and exposes typed data to specs
├── tests/
│   ├── fixtures.ts           # custom fixtures that inject page objects
│   └── *.spec.ts             # one spec per scenario outline
├── utils/sorting.ts          # helpers for building expected sort order
├── docs/                     # logs of local test runs
└── playwright.config.ts
```

## Test data (JSON)

All test data is stored in JSON files under [`test-data/json/`](test-data/json/) and mirrors the
`Examples:` tables of the feature file:

| File | Used by |
|------|---------|
| `products.json` | product catalogue (name, price, category, brand), referenced by key |
| `viewProductDetails.json` | View product details |
| `searchProducts.json` | Search for products by keyword |
| `sortProducts.json` | Sort products |
| `addToBasket.json` | Add a product to the basket |

[`test-data/testData.ts`](test-data/testData.ts) reads the files with `fs`, resolves product keys
(failing fast on a typo) and exports typed arrays. To add a test case, just add a row to the JSON file.

## Configuration highlights (`playwright.config.ts`)

| Requirement | Setting |
|-------------|---------|
| Browsers: Chrome, Firefox, Safari | `projects`: `chromium`, `firefox`, `webkit` (WebKit = Safari engine) |
| Headless mode | `use.headless: true` |
| Parallel execution, 2 instances | `fullyParallel: true`, `workers: 2` |
| Re-run a failed test 2 times before marking it failed | `retries: 2` |
| Debugging artifacts | `trace: 'on-first-retry'`, screenshot + video on failure, HTML report |
| Stable locators | `testIdAttribute: 'data-test'` → `page.getByTestId(...)` |

## Setup

Requirements: Node.js 18+.

```bash
npm ci
```

```bash
npx playwright install --with-deps
```

## Running tests (CLI)

All browsers, headless, 2 workers, 2 retries (all from config):

```bash
npx playwright test
```

Single browser:

```bash
npm run test:chrome
```

```bash
npm run test:firefox
```

```bash
npm run test:safari
```

Explicit flags (same as the config, shown for clarity):

```bash
npx playwright test --project=chromium --project=firefox --project=webkit --workers=2 --retries=2
```

Open the HTML report:

```bash
npm run report
```

## CI (GitHub Actions)

[`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) runs the suite on every push and pull request
in a matrix of **chromium / firefox / webkit** (headless, 2 workers, 2 retries) and uploads the HTML report
of each browser as a build artifact.

## Results

| Browser | Tests | Result |
|---------|-------|--------|
| Chromium (Chrome) | 15 | ✅ 15 passed |
| Firefox | 15 | ✅ 15 passed |
| WebKit (Safari) | 15 | ✅ 15 passed |

Latest green run: [GitHub Actions](https://github.com/hovo-gharibjanyan/PlaywrigthEPAM/actions/workflows/playwright.yml).
A local run log is stored in [`docs/`](docs/).

## Notes on stability

- Product IDs are **not** hard-coded: the demo database is reset periodically and IDs change.
- Tests navigate inside the SPA (clicks / browser Back) instead of repeated `page.goto`,
  which keeps them fast and avoids the site's Cloudflare bot check on CI runners.
