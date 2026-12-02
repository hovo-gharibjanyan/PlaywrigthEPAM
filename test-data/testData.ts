import fs from 'node:fs';
import path from 'node:path';

/**
 * Loads test data from the JSON files in `test-data/json/`.
 * The JSON files mirror the Examples tables of features/practice_software_testing.feature;
 * products are referenced by key and resolved from `products.json`.
 */

const JSON_DIR = path.join(__dirname, 'json');

/** Reads and parses a JSON file from `test-data/json/`. */
export function readJson<T>(fileName: string): T {
  const filePath = path.join(JSON_DIR, fileName);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
}

// ---------- Types ----------

export interface ProductData {
  name: string;
  price: string;
  category: string;
  brand: string;
}

export const SORT_ORDERS = [
  'ascending name',
  'descending name',
  'ascending price',
  'descending price',
  'ascending CO₂ rating',
  'descending CO₂ rating',
] as const;
export type SortOrder = (typeof SORT_ORDERS)[number];

interface ScenarioFile<E> {
  scenario: string;
  examples: E[];
}

// ---------- Products ----------

export const PRODUCTS = readJson<Record<string, ProductData>>('products.json');

/** Returns a product by its key in products.json, failing fast on a typo in the data. */
function getProduct(key: string): ProductData {
  const product = PRODUCTS[key];
  if (!product) {
    throw new Error(`Unknown product key "${key}". Available: ${Object.keys(PRODUCTS).join(', ')}`);
  }
  return product;
}

// ---------- Scenario: View product details ----------

export const VIEW_PRODUCT_EXAMPLES: ProductData[] = readJson<ScenarioFile<{ product: string }>>(
  'viewProductDetails.json',
).examples.map((e) => getProduct(e.product));

// ---------- Scenario: Search for products by keyword ----------

export const SEARCH_EXAMPLES: string[] = readJson<ScenarioFile<{ searchTerm: string }>>(
  'searchProducts.json',
).examples.map((e) => e.searchTerm);

// ---------- Scenario: Sort products ----------

export const SORT_EXAMPLES: { sortOption: string; expectedOrder: SortOrder }[] = readJson<
  ScenarioFile<{ sortOption: string; expectedOrder: string }>
>('sortProducts.json').examples.map((e) => {
  if (!(SORT_ORDERS as readonly string[]).includes(e.expectedOrder)) {
    throw new Error(`Unknown expectedOrder "${e.expectedOrder}" in sortProducts.json`);
  }
  return { sortOption: e.sortOption, expectedOrder: e.expectedOrder as SortOrder };
});

// ---------- Scenario: Add a product to the basket ----------

const basketData = readJson<
  ScenarioFile<{ initialCount: number; product: string; expectedCount: number }> & { fillerProduct: string }
>('addToBasket.json');

/** Product used to pre-fill the basket in the "Given the basket contains N products" step */
export const FILLER_PRODUCT: ProductData = getProduct(basketData.fillerProduct);

export const ADD_TO_BASKET_EXAMPLES: { initialCount: number; product: ProductData; expectedCount: number }[] =
  basketData.examples.map((e) => ({
    initialCount: e.initialCount,
    product: getProduct(e.product),
    expectedCount: e.expectedCount,
  }));
