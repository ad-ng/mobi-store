import { Link } from 'react-router-dom'
import { ArrowUpRight, Heart } from 'lucide-react'
import { formatPrice } from '../../shared/money'
import { useSaved } from '../saved/SavedContext'
import { productImage, type Product } from './products'

export function SaveButton({ product, labelled = false }: { product: Product; labelled?: boolean }) {
  const { ids, toggle } = useSaved()
  const saved = ids.includes(product.id)

  return (
    <button type="button" className={labelled ? 'button button-outline save-action' : 'card-save icon-button'}
      aria-label={`Save ${product.name}`} aria-pressed={saved} onClick={() => toggle(product.id)}>
      <Heart size={18} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
      {labelled && (saved ? 'Saved' : 'Save')}
    </button>
  )
}

function ProductCard({ product, showNew, priority }: { product: Product; showNew: boolean; priority: boolean }) {
  return (
    <article className="product-card">
      <Link className="product-link" to={`/products/${product.id}`}>
        <div className="product-media">
          <img src={productImage(product)} alt="" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} width="384" height="512" />
          {showNew && product.isNew && <span className="product-mark">New</span>}
        </div>
        <div className="product-caption">
          <h3>{product.name}</h3>
          <p className="product-color">{product.color}</p>
          <div className="product-caption-bottom">
            <span>{formatPrice(product.price)}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </div>
        </div>
      </Link>
      <SaveButton product={product} />
    </article>
  )
}

export function ProductGrid({ items, showNew = true, prioritizeFirstImage = false }: { items: Product[]; showNew?: boolean; prioritizeFirstImage?: boolean }) {
  return <div className="product-grid">
    {items.map((product, index) => <ProductCard key={product.id} product={product} showNew={showNew} priority={prioritizeFirstImage && index === 0} />)}
  </div>
}
