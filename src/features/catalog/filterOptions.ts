import { categories, type Category, type Product } from './products'

export type FilterKey = 'type' | 'size' | 'color' | 'price'

export interface FilterOption {
  value: string
  label: string
  swatch?: string
  matches: (product: Product) => boolean
}

export interface FilterGroup {
  key: FilterKey
  title: string
  sections: { title?: string; options: FilterOption[] }[]
}

const sizeSystems = [
  { title: 'T-shirts & hoodies', categories: ['t-shirts', 'hoodies'] },
  { title: 'Waist (inches)', categories: ['pants'] },
  { title: 'Shoes (EU)', categories: ['shoes'] },
  { title: 'Belt length', categories: ['belts'] },
  { title: 'Caps', categories: ['caps'] },
]

const colorSwatches: Record<string, string> = {
  Burgundy: '#682533',
  Charcoal: '#353435',
  Cream: '#e3d4ba',
  'Dark Blue': '#23334a',
  'Dark Brown': '#483027',
  Ivory: '#f4ede0',
  Olive: '#55573b',
  'Washed Black': '#474548',
}

const priceBands = [
  { value: 'under-30000', label: 'Under 30,000 RWF', matches: (product: Product) => product.price < 30000 },
  { value: '30000-49999', label: '30,000–49,999 RWF', matches: (product: Product) => product.price >= 30000 && product.price < 50000 },
  { value: '50000-plus', label: '50,000 RWF and up', matches: (product: Product) => product.price >= 50000 },
]
const previousPriceBand = { value: '30000-plus', label: '30,000 RWF and up', matches: (product: Product) => product.price >= 30000 }

export function getCatalogFilters(collection: Product[], category: Category | undefined, params: URLSearchParams): FilterGroup[] {
  if (!collection.length) return []
  const types = categories.filter(({ id }) => collection.some((product) => product.category === id))
  const selectedTypes = params.getAll('type').filter((value) => types.some(({ id }) => id === value))
  const hasTypeFilter = !category && types.length > 1
  const scopedCollection = hasTypeFilter && selectedTypes.length
    ? collection.filter((product) => selectedTypes.includes(product.category))
    : collection
  const selectedSizes = params.getAll('size')
  const sizeSections = sizeSystems.flatMap((system) => {
    const available = scopedCollection.filter((product) => system.categories.includes(product.category)).flatMap((product) => product.sizes)
    const retained = collection.filter((product) => system.categories.includes(product.category))
      .flatMap((product) => product.sizes.filter((size) => selectedSizes.includes(size)))
    const sizes = new Set([...available, ...retained])
    if (!sizes.size) return []
    return [{
      title: system.title,
      options: [...sizes].map((value) => ({ value, label: value, matches: (product: Product) => product.sizes.includes(value) })),
    }]
  })
  const selectedColors = params.getAll('color')
  const visibleColors = new Set(scopedCollection.map((product) => product.color))
  const colors: FilterOption[] = [...new Set(collection.map((product) => product.color))]
    .filter((color) => visibleColors.has(color) || selectedColors.includes(color)).sort().map((value) => ({
    value, label: value, swatch: colorSwatches[value], matches: (product) => product.color === value,
  }))
  const selectedPrices = params.getAll('price')
  const prices = priceBands.filter((band) => selectedPrices.includes(band.value) || scopedCollection.some(band.matches))
  if (selectedPrices.includes(previousPriceBand.value)) prices.push(previousPriceBand)

  return [
    ...(hasTypeFilter ? [{
      key: 'type' as const, title: 'Product type',
      sections: [{ options: types.map(({ id, name }) => ({ value: id, label: name, matches: (product: Product) => product.category === id })) }],
    }] : []),
    { key: 'size', title: 'Size', sections: sizeSections },
    { key: 'color', title: 'Color', sections: [{ options: colors }] },
    { key: 'price', title: 'Price', sections: [{ options: prices }] },
  ]
}
