import { Minus, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatPrice } from '../../shared/money'
import { productImage, productsById } from '../catalog/products'
import { maxQuantity, useBag } from './BagContext'

export function EmptyBag() {
  return <div className="empty-state">
    <h2>Your bag is empty</h2>
    <Link className="button button-brand" to="/shop">Browse the shop</Link>
  </div>
}

export function BagPage() {
  const { count, lines, subtotal, update } = useBag()

  return <section className="container page-space">
    <h1>Shopping bag</h1>
    {lines.length === 0 ? <EmptyBag /> : <div className="order-layout">
      <ul className="bag-list">
        {lines.map(({ productId, size, quantity }) => {
          const product = productsById.get(productId)!
          return <li className="bag-line" key={`${productId}-${size}`}>
            <Link to={`/products/${productId}`} tabIndex={-1} aria-hidden="true"><img src={productImage(product)} alt="" width="105" height="125" /></Link>
            <div className="bag-line-info">
              <h2><Link to={`/products/${productId}`}>{product.name}</Link></h2>
              <p>{product.color} · {size}</p>
              <div className="quantity-row">
                <div className="quantity">
                  <button type="button" className="icon-button" disabled={quantity === 1} aria-label={`Decrease quantity of ${product.name}, ${size}`} onClick={() => update(productId, size, quantity - 1)}><Minus size={15} /></button>
                  <span aria-live="polite">{quantity}</span>
                  <button type="button" className="icon-button" disabled={quantity >= maxQuantity} aria-label={`Increase quantity of ${product.name}, ${size}`} onClick={() => update(productId, size, quantity + 1)}><Plus size={15} /></button>
                </div>
                <button type="button" className="plain-link" aria-label={`Remove ${product.name}, ${size}`} onClick={() => update(productId, size, 0)}>Remove</button>
              </div>
            </div>
            <span className="line-price">{formatPrice(product.price * quantity)}</span>
          </li>
        })}
      </ul>
      <aside className="order-summary">
        <h2>Order summary</h2>
        <div className="summary-line"><span>Subtotal ({count} {count === 1 ? 'item' : 'items'})</span><strong>{formatPrice(subtotal)}</strong></div>
        <p className="muted">Delivery is calculated at checkout.</p>
        <Link className="button button-brand" to="/checkout">Continue to checkout</Link>
        <Link className="plain-link" to="/shop">Continue shopping</Link>
      </aside>
    </div>}
  </section>
}
