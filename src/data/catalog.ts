/**
 * Authoritative Product Catalog for Client UI and Server-Side Payment Pricing
 * All prices are in INR (Indian Rupees).
 */

export interface CatalogItem {
  id: string;
  name: string;
  category: string;
  priceInr: number;
  compareAtInr?: number;
  image: string;
  description: string;
}

export const FREE_SHIPPING_THRESHOLD_INR = 1499;
export const STANDARD_SHIPPING_FEE_INR = 99;
export const CUSTOM_COMBO_DISCOUNT_RATE = 0.15;

export const COMBO_COMPONENT_IDS = ['clothing', 'grooming', 'accessories', 'toys'] as const;
export type ComboComponentId = (typeof COMBO_COMPONENT_IDS)[number];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'clothing',
    name: 'Boutique Knit Pet Sweater',
    category: 'Pet Clothing',
    priceInr: 899,
    image: '/src/assets/images/product_pet_clothing_1792649046033.jpg',
    description: 'Comfortable and stylish clothing designed to make your pet feel special.',
  },
  {
    id: 'grooming',
    name: 'Bamboo Brush & Paw Care Kit',
    category: 'Pet Grooming',
    priceInr: 649,
    image: '/src/assets/images/product_pet_grooming_1792649046383.jpg',
    description: 'Everyday grooming essentials to help keep your pet clean, comfortable and cared for.',
  },
  {
    id: 'accessories',
    name: 'Sage Collar & Brass Leash Set',
    category: 'Pet Accessories',
    priceInr: 1199,
    image: '/src/assets/images/product_pet_accessories_1792649046805.jpg',
    description: 'Thoughtful accessories that bring convenience and style to everyday pet life.',
  },
  {
    id: 'toys',
    name: 'Interactive Play & Chew Bundle',
    category: 'Pet Toys',
    priceInr: 549,
    image: '/src/assets/images/product_pet_toys_1792649048598.jpg',
    description: 'Fun and engaging toys to keep your furry companions curious, active and entertained.',
  },
  {
    id: 'premium-combo',
    name: 'Pawfurrs Premium Combo',
    category: 'Signature Combo 01',
    priceInr: 2499,
    image: '/assets/aistudio/1.Pawfurrs_Premium_Combo_1a914b9c.jpeg',
    description:
      'Give your pets the ultimate pampering experience with our Premium Combo. A thoughtfully curated collection of stylish clothing, grooming essentials, playful toys and everyday accessories, packed with love in a premium gift box.',
  },
  {
    id: 'new-pet-kit',
    name: 'Pawfurrs New Pet Kit',
    category: 'Signature Combo 02',
    priceInr: 2199,
    image: '/assets/aistudio/2.Pawfurrs_New_Pet_Kit_Combo_f422382c.png',
    description:
      'Welcoming a new puppy or kitten? Make their first days extra special with our New Pet Kit. Everything a new pet parent needs to begin their journey, from grooming essentials and clothing to toys, feeding accessories and everyday care products.',
  },
  {
    id: 'customise-combo',
    name: 'Pawfurrs Customise Your Combo',
    category: 'Signature Combo 03',
    priceInr: 1999,
    image: '/assets/aistudio/3.Pawfurrs_Customise_Your_Combo_b3654a76.jpeg',
    description:
      "Why settle for ready-made when you can create your own? Choose your favourite pet clothing, toys, grooming products and accessories to build a personalised Pawfurrs box. Mix, match and customise a combo that perfectly suits your pet's personality and needs.",
  },
  {
    id: 'pawfurrs-combo',
    name: 'The Pawfurrs Signature Combo',
    category: '4-in-1 Gift Package',
    priceInr: 2499,
    compareAtInr: 3296,
    image: '/assets/aistudio/1.Pawfurrs_Premium_Combo_1a914b9c.jpeg',
    description: '1 Pet Clothing Item, 1 Pet Grooming Item, 1 Pet Accessory, and 1 Pet Toy in our keepsake box.',
  },
];

export const CATALOG_BY_ID: Record<string, CatalogItem> = Object.fromEntries(
  CATALOG_ITEMS.map((item) => [item.id, item])
);

export function calculateComboPricing(selectedIds: string[]) {
  const uniqueValid = Array.from(new Set(selectedIds)).filter((id) =>
    (COMBO_COMPONENT_IDS as readonly string[]).includes(id)
  );
  const originalInr = uniqueValid.reduce((sum, id) => sum + CATALOG_BY_ID[id].priceInr, 0);

  if (uniqueValid.length === 4) {
    const finalInr = CATALOG_BY_ID['pawfurrs-combo'].priceInr;
    return {
      selectedIds: uniqueValid,
      originalInr,
      finalInr,
      savingsInr: originalInr - finalInr,
      isFullCombo: true,
      isDiscountedCombo: true,
    };
  }

  if (uniqueValid.length >= 2) {
    const finalInr = Math.round(originalInr * (1 - CUSTOM_COMBO_DISCOUNT_RATE));
    return {
      selectedIds: uniqueValid,
      originalInr,
      finalInr,
      savingsInr: originalInr - finalInr,
      isFullCombo: false,
      isDiscountedCombo: true,
    };
  }

  return {
    selectedIds: uniqueValid,
    originalInr,
    finalInr: originalInr,
    savingsInr: 0,
    isFullCombo: false,
    isDiscountedCombo: false,
  };
}

export function buildCustomComboId(selectedIds: string[]): string {
  const pricing = calculateComboPricing(selectedIds);
  if (pricing.selectedIds.length === 4) {
    return 'pawfurrs-combo';
  }
  if (pricing.selectedIds.length === 1) {
    return pricing.selectedIds[0];
  }
  if (pricing.selectedIds.length >= 2) {
    const sorted = [...pricing.selectedIds].sort();
    return `custom-combo:${sorted.join('+')}`;
  }
  return '';
}

export function resolveBagCatalogItem(id: string): CatalogItem | undefined {
  if (CATALOG_BY_ID[id]) {
    return CATALOG_BY_ID[id];
  }

  if (id.startsWith('custom-combo:')) {
    const rawParts = id.slice('custom-combo:'.length).split('+').filter(Boolean);
    const uniqueSorted = Array.from(new Set(rawParts)).sort();
    const allValid =
      uniqueSorted.length >= 2 &&
      uniqueSorted.length <= 3 &&
      uniqueSorted.every((part) => (COMBO_COMPONENT_IDS as readonly string[]).includes(part));

    if (!allValid) {
      return undefined;
    }

    const pricing = calculateComboPricing(uniqueSorted);
    const categoryNames = uniqueSorted.map((part) => CATALOG_BY_ID[part].category);

    return {
      id: `custom-combo:${uniqueSorted.join('+')}`,
      name: `Custom Combo (${categoryNames.join(' + ')})`,
      category: `${uniqueSorted.length}-Item Custom Combo`,
      priceInr: pricing.finalInr,
      compareAtInr: pricing.originalInr,
      image: '/src/assets/images/combo_pawfurrs_giftbox_1792649047708.jpg',
      description: `Custom Pawfurrs combo package with ${categoryNames.join(', ')}.`,
    };
  }

  return undefined;
}
