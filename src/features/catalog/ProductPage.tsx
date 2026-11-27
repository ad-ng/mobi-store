import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { formatPrice } from '../../shared/money'
import { useBag } from '../bag/BagContext'
import { NotFoundPage } from '../info/InfoPage'
import { ProductGrid, SaveButton } from './ProductCard'
import { categories, categoryPath, productImage, products, productsById, type Product } from './products'

export function ProductPage() {
  const { id } = useParams()
  const product = productsById.get(id ?? '')
  return product ? <ProductDetails key={product.id} product={product} /> : <NotFoundPage />
}

function ProductDetails({ product }: { product: Product }) {
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : '')
  const [error, setError] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const { add, notice } = useBag()
  const category = categories.find((entry) => entry.id === product.category)!
  const related = products.filter((candidate) => candidate.category === product.category && candidate.id !== product.id)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!size) {
      setError(true)
      event.currentTarget.querySelector('input')?.focus()
      return
    }
    add(product.id, size)
    setSubmitted(true)
  }

  return (
    <div className="container page-space">
      <p className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to={categoryPath(category)}>{category.name}</Link><span>/</span>{product.name}</p>
      <article className="detail-layout">
        <img className="detail-image" src={productImage(product)} alt={`${product.name} in ${product.color}`} width="384" height="512" />
        <div className="detail-copy">
          <h1>{product.name}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="muted">Color · {product.color}</p>
          <p>{product.description}</p>
          <form onSubmit={onSubmit}>
            <div className="size-header"><span id="size-label">Size</span><Link to="/info/size-guide">Size guide</Link></div>
            <fieldset className="size-options" aria-labelledby="size-label" aria-describedby={error ? 'size-error' : undefined}>
              {product.sizes.map((option) => <label key={option}>
                <input type="radio" name="size" value={option} checked={size === option} onChange={() => { setSize(option); setError(false) }} />
                <span>{option}</span>
              </label>)}
            </fieldset>
            {error && <p id="size-error" className="error" role="alert">Choose a size to add this item.</p>}
            <div className="detail-actions">
              <button className="button button-brand" type="submit"><ShoppingCart size={17} aria-hidden="true" /> Add to bag</button>
              <SaveButton product={product} labelled />
            </div>
            <div className="bag-notice" role="status">{submitted && notice && <>{notice} <Link to="/bag">View bag</Link></>}</div>
          </form>
          <details><summary>Materials & care</summary><p>{product.care}</p></details>
          <details><summary>Delivery & returns</summary><p>See the <Link to="/info/delivery">demo delivery and returns details</Link>.</p></details>
        </div>
      </article>
      {related.length > 0 && <section className="related"><h2>More {category.name.toLowerCase()}</h2><ProductGrid items={related} /></section>}
    </div>
  )
}
