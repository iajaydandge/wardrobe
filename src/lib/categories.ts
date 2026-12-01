export type CategoryId =
  | 'upperwear'
  | 'bottomwear'
  | 'outerwear'
  | 'footwear'
  | 'accessories'
  | 'fabrics'
  | 'fits'

export interface CategoryMeta {
  id: CategoryId
  label: string
  shortLabel: string
  description: string
  subcategories: string[]
  routePrefix: 'glossary' | 'fabrics'
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'upperwear',
    label: 'Upperwear',
    shortLabel: 'Upperwear',
    description: 'T-shirts, woven shirts, sweatshirts, and knit layers worn on the torso.',
    subcategories: ['T-shirts', 'Shirts', 'Sweatshirts and hoodies'],
    routePrefix: 'glossary',
  },
  {
    id: 'bottomwear',
    label: 'Bottomwear',
    shortLabel: 'Bottomwear',
    description: 'Jeans, tailored and casual trousers, shorts, and utility legwear.',
    subcategories: ['Jeans', 'Trousers', 'Other bottomwear'],
    routePrefix: 'glossary',
  },
  {
    id: 'outerwear',
    label: 'Outerwear',
    shortLabel: 'Outerwear',
    description: 'Jackets, coats, and weather-protective outer layers.',
    subcategories: ['Jackets & Coats'],
    routePrefix: 'glossary',
  },
  {
    id: 'footwear',
    label: 'Footwear',
    shortLabel: 'Footwear',
    description: 'Sneakers, dress shoes, boots, and warm-weather slip-ons.',
    subcategories: ['Sneakers', 'Formal and smart footwear', 'Boots', 'Other'],
    routePrefix: 'glossary',
  },
  {
    id: 'accessories',
    label: 'Accessories',
    shortLabel: 'Accessories',
    description: 'Belts, bags, headwear, eyewear, and everyday carry essentials.',
    subcategories: ['Watches', 'Belts & Leather', 'Bags', 'Headwear & Everyday'],
    routePrefix: 'glossary',
  },
  {
    id: 'fabrics',
    label: 'Fabrics and materials',
    shortLabel: 'Fabrics',
    description: 'Fibres, weaves, knits, leather, and textile performance properties.',
    subcategories: ['Fibres & Weaves', 'Knits & Fleece', 'Leather & Concepts'],
    routePrefix: 'fabrics',
  },
  {
    id: 'fits',
    label: 'Fits and construction',
    shortLabel: 'Fits & Construction',
    description: 'Garment silhouettes, cut proportions, seams, collars, and tailoring terms.',
    subcategories: ['Fits', 'Construction and garment terminology'],
    routePrefix: 'glossary',
  },
]

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, CategoryMeta>

export function isCategoryId(value: string): value is CategoryId {
  return value in CATEGORY_MAP
}

export function getEntryUrl(entry: { slug: string; category: CategoryId }): string {
  const prefix = CATEGORY_MAP[entry.category]?.routePrefix ?? 'glossary'
  return `/${prefix}/${entry.slug}`
}
