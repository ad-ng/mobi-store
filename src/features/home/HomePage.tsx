import { ArrowRight, MapPin, PackageCheck, Shirt } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductGrid } from '../catalog/ProductCard'
import { categories, categoryPath, products, type Product } from '../catalog/products'

const arrivals = products.filter((product) => product.isNew).slice(0, 4)
const shopPreview = products.filter((product) => !product.isNew).slice(0, 4)
const tShirts = products.filter((product) => product.category === 't-shirts').slice(0, 4)

interface HomeProductSectionProps {
  id: string
  title: string
  href: string
  linkText: string
  items: Product[]
  primary?: boolean
}

function HomeProductSection({ id, title, href, linkText, items, primary = false }: HomeProductSectionProps) {
  const Heading = primary ? 'h1' : 'h2'

  return (
    <section className="home-product-section" aria-labelledby={id}>
      <div className="home-product-heading">
        <Heading id={id}>{title}</Heading>
        <Link className="text-link" to={href}>{linkText} <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <ProductGrid items={items} showNew={!primary} prioritizeFirstImage={primary} />
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <div className="container home-products">
        <HomeProductSection id="arrivals" title="New arrivals" href="/shop?new=1" linkText="View all new arrivals" items={arrivals} primary />
        <HomeProductSection id="shop-all" title="Shop all" href="/shop" linkText="View full catalog" items={shopPreview} />
        <HomeProductSection id="t-shirts" title="T-shirts" href="/shop?category=t-shirts" linkText="View all T-shirts" items={tShirts} />
      </div>

      <section className="category-section" aria-labelledby="categories">
        <div className="container category-layout">
          <div className="category-heading">
            <h2 id="categories">Shop by category</h2>
            <Link className="text-link" to="/shop">Shop all <ArrowRight size={16} /></Link>
          </div>
          <ul className="category-list">
            {categories.map((category) => (
              <li key={category.id}>
                <Link className="category-link" to={categoryPath(category)}>
                  {category.name} <ArrowRight size={19} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container service-strip" aria-label="Shopping information">
        <Link to="/info/delivery"><MapPin size={22} /><span><strong>Delivery available</strong><small>Contact the shop</small></span></Link>
        <Link to="/info/delivery#returns"><PackageCheck size={22} /><span><strong>Returns & exchanges</strong><small>See the demo policy</small></span></Link>
        <Link to="/info/size-guide"><Shirt size={22} /><span><strong>Size guide</strong><small>Find your fit</small></span></Link>
      </section>
    </>
  )
}
