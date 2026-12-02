/** Test data taken from the Examples tables of features/practice_software_testing.feature */

export interface ProductData {
  id: string;
  name: string;
  price: string;
  category: string;
  brand: string;
}

export const PRODUCTS: Record<string, ProductData> = {
  combinationPliers: {
    id: '01M8T7PDP1KWDZ8QMQPNQFSRZX',
    name: 'Combination Pliers',
    price: '$14.15',
    category: 'Pliers',
    brand: 'ForgeFlex Tools',
  },
  clawHammer: {
    id: '01M8T7PDPDKJW5BMC0KKXCZ6BZ',
    name: 'Claw Hammer',
    price: '$11.48',
    category: 'Hammer',
    brand: 'MightyCraft Hardware',
  },
  slipJointPliers: {
    id: '01M8T7PDP9NCM3Y0Z0M60QPD4P',
    name: 'Slip Joint Pliers',
    price: '$9.17',
    category: 'Pliers',
    brand: 'MightyCraft Hardware',
  },
};

/** Product used to pre-fill the basket in "Add a product to the basket" Given step */
export const FILLER_PRODUCT = PRODUCTS.combinationPliers;

export const VIEW_PRODUCT_EXAMPLES: ProductData[] = [
  PRODUCTS.combinationPliers,
  PRODUCTS.clawHammer,
  PRODUCTS.slipJointPliers,
];

export const SEARCH_EXAMPLES: string[] = ['hammer', 'pliers', 'saw'];

export type SortOrder =
  | 'ascending name'
  | 'descending name'
  | 'ascending price'
  | 'descending price'
  | 'ascending CO₂ rating'
  | 'descending CO₂ rating';

export const SORT_EXAMPLES: { sortOption: string; expectedOrder: SortOrder }[] = [
  { sortOption: 'Name (A - Z)', expectedOrder: 'ascending name' },
  { sortOption: 'Name (Z - A)', expectedOrder: 'descending name' },
  { sortOption: 'Price (Low - High)', expectedOrder: 'ascending price' },
  { sortOption: 'Price (High - Low)', expectedOrder: 'descending price' },
  { sortOption: 'CO₂ Rating (A - E)', expectedOrder: 'ascending CO₂ rating' },
  { sortOption: 'CO₂ Rating (E - A)', expectedOrder: 'descending CO₂ rating' },
];

export const ADD_TO_BASKET_EXAMPLES: { initialCount: number; product: ProductData; expectedCount: number }[] = [
  { initialCount: 0, product: PRODUCTS.combinationPliers, expectedCount: 1 },
  { initialCount: 1, product: PRODUCTS.clawHammer, expectedCount: 2 },
  { initialCount: 3, product: PRODUCTS.slipJointPliers, expectedCount: 4 },
];
