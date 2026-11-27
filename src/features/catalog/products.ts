export const categories = [
  { id: 't-shirts', name: 'T-Shirts' },
  { id: 'pants', name: 'Pants' },
  { id: 'hoodies', name: 'Hoodies' },
  { id: 'shoes', name: 'Shoes' },
  { id: 'caps', name: 'Caps' },
  { id: 'belts', name: 'Belts' },
] as const

export type Category = typeof categories[number]

export function categoryPath(category: Category) {
  return `/shop?category=${category.id}`
}

export interface Product {
  id: string
  name: string
  category: Category['id']
  color: string
  price: number
  sizes: readonly string[]
  description: string
  care: string
  isNew?: boolean
}

const letterSizes = ['XS', 'S', 'M', 'L', 'XL']
const waistSizes = ['28', '30', '32', '34', '36']

export const products: Product[] = [
  {
    id: 'heavyweight-tee', name: 'Heavyweight Tee', category: 't-shirts', color: 'Ivory', price: 22000,
    sizes: letterSizes, description: 'A crew-neck T-shirt in sturdy cotton jersey with a relaxed fit and a ribbed neckline.',
    care: 'Cotton jersey. Machine wash cold and tumble dry low.', isNew: true,
  },
  {
    id: 'heavyweight-hoodie', name: 'Heavyweight Hoodie', category: 'hoodies', color: 'Burgundy', price: 44000,
    sizes: ['S', 'M', 'L', 'XL'], description: 'A cotton-fleece pullover with a roomy hood, ribbed cuffs and a front pocket.',
    care: 'Cotton-blend fleece. Wash inside out in cold water and hang to dry.', isNew: true,
  },
  {
    id: 'straight-fit-chinos', name: 'Straight-Fit Chinos', category: 'pants', color: 'Charcoal', price: 39000,
    sizes: waistSizes, description: 'Straight-leg pants in cotton twill with side pockets, belt loops and a zip fly.',
    care: 'Cotton twill. Machine wash cold with similar colors.', isNew: true,
  },
  {
    id: 'court-sneakers', name: 'Court Sneakers', category: 'shoes', color: 'Cream', price: 58000,
    sizes: ['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    description: 'Low-top lace-up shoes with a padded collar and a textured rubber sole.',
    care: 'Synthetic upper and rubber sole. Wipe clean with a damp cloth.', isNew: true,
  },
  {
    id: 'straight-leg-jeans', name: 'Straight-Leg Jeans', category: 'pants', color: 'Dark Blue', price: 45000,
    sizes: waistSizes, description: 'Mid-rise jeans with a straight leg, five pockets and a dark wash.',
    care: 'Cotton denim. Wash inside out in cold water.',
  },
  {
    id: 'washed-cotton-tee', name: 'Washed Cotton Tee', category: 't-shirts', color: 'Washed Black', price: 20000,
    sizes: letterSizes, description: 'A soft cotton T-shirt with a straight hem and a washed finish.',
    care: 'Cotton jersey. Wash cold with dark colors.',
  },
  {
    id: 'six-panel-cap', name: 'Six-Panel Cap', category: 'caps', color: 'Olive', price: 16000,
    sizes: ['One size'], description: 'A soft cotton cap with a curved brim and an adjustable back strap.',
    care: 'Cotton twill. Spot clean and air dry.',
  },
  {
    id: 'leather-belt', name: 'Leather Belt', category: 'belts', color: 'Dark Brown', price: 23000,
    sizes: ['85 cm', '90 cm', '95 cm', '100 cm', '105 cm'],
    description: 'A plain leather belt with a single-prong buckle and a 35 mm strap.',
    care: 'Leather strap. Wipe with a soft cloth and keep dry.',
  },
  {
    id: 'boxy-cotton-tee', name: 'Boxy Cotton Tee', category: 't-shirts', color: 'Olive', price: 24000,
    sizes: ['S', 'M', 'L', 'XL'], description: 'A plain cotton T-shirt with dropped shoulders and a wide, straight cut.',
    care: 'Cotton jersey. Machine wash cold and lay flat to dry.',
  },
  {
    id: 'striped-crew-neck-tee', name: 'Striped Crew-Neck Tee', category: 't-shirts', color: 'Charcoal', price: 26000,
    sizes: letterSizes, description: 'A relaxed crew-neck T-shirt with thin charcoal and ivory stripes and a ribbed collar.',
    care: 'Cotton jersey. Machine wash cold with similar colors.',
  },
]

export const productsById = new Map(products.map((product) => [product.id, product]))
export const productImage = (product: Product) => `/images/${product.id}.jpg`
