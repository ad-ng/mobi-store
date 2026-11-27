import { Link } from 'react-router-dom'
import { ProductGrid } from '../catalog/ProductCard'
import { products } from '../catalog/products'
import { useSaved } from './SavedContext'

export function SavedPage() {
  const { ids } = useSaved()
  const items = products.filter((product) => ids.includes(product.id))
  return <section className="container page-space">
    <h1>Saved items</h1>
    {items.length ? <ProductGrid items={items} /> : <div className="empty-state">
      <h2>Your saved list is empty</h2><p>Tap the heart on an item to keep it here.</p>
      <Link className="button button-brand" to="/shop">Browse the shop</Link>
    </div>}
  </section>
}
