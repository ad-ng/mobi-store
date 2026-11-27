import { useState, type FormEvent } from 'react'
import { ArrowLeft, CircleCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useBag } from '../bag/BagContext'
import { EmptyBag } from '../bag/BagPage'
import { productsById } from '../catalog/products'
import { formatPrice } from '../../shared/money'
import { storeLocation } from '../../shared/storeDetails'
import { getDeliveryFee } from './delivery'

export function CheckoutPage() {
  const { lines, subtotal, clear } = useBag()
  const [confirmation, setConfirmation] = useState<{ reference: string; total: number } | null>(null)
  const [method, setMethod] = useState<'delivery' | 'pickup'>('delivery')
  const fee = method === 'delivery' ? getDeliveryFee(subtotal) : 0

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const orderNumber = crypto.getRandomValues(new Uint32Array(1))[0]
    setConfirmation({
      reference: `MS-${orderNumber.toString(16).padStart(8, '0').toUpperCase()}`,
      total: subtotal + fee,
    })
    clear()
  }

  if (confirmation) return <section className="container page-space confirmation">
    <CircleCheck size={36} aria-hidden="true" />
    <h1>Demo order complete</h1>
    <p>Your test reference is <strong>{confirmation.reference}</strong>.</p>
    <p>Total · {formatPrice(confirmation.total)}</p>
    <p className="muted">No payment was collected and no order was sent.</p>
    <Link className="button button-brand" to="/shop">Back to the shop</Link>
  </section>

  return <section className="container page-space">
    <Link className="text-link" to="/bag"><ArrowLeft size={16} /> Back to bag</Link>
    <h1>Guest checkout</h1>
    {lines.length === 0 ? <EmptyBag /> : <>
      <p className="checkout-demo">This is a demo checkout. Use sample contact details.</p>
      <form className="order-layout checkout-form" onSubmit={submit}>
        <div>
          <h2>Contact details</h2>
          <div className="fields">
            <label>Full name<input name="name" autoComplete="name" required /></label>
            <label>Email address<input type="email" name="email" autoComplete="email" required /></label>
            <label>Phone number<input type="tel" name="phone" autoComplete="tel" placeholder="+250 7XX XXX XXX" required /></label>
          </div>
          <fieldset className="delivery-options">
            <legend>How would you like to receive your order?</legend>
            <label><input type="radio" name="method" checked={method === 'delivery'} onChange={() => setMethod('delivery')} /> Kigali delivery</label>
            <label><input type="radio" name="method" checked={method === 'pickup'} onChange={() => setMethod('pickup')} /> Pickup in Biryogo</label>
          </fieldset>
          {method === 'pickup' && <p className="pickup-location">{storeLocation}, Kigali</p>}
          {method === 'delivery' && <div className="fields">
            <label>Kigali district<select name="district" required defaultValue=""><option value="" disabled>Choose a district</option><option>Gasabo</option><option>Kicukiro</option><option>Nyarugenge</option></select></label>
            <label>Street address or landmark<input name="address" autoComplete="street-address" required /></label>
          </div>}
        </div>
        <aside className="order-summary">
          <h2>Order summary</h2>
          {lines.map((line) => {
            const product = productsById.get(line.productId)!
            return <div className="summary-line" key={`${line.productId}-${line.size}`}><span>{product.name} · {line.size} × {line.quantity}</span><span>{formatPrice(product.price * line.quantity)}</span></div>
          })}
          <div className="summary-line"><span>{method === 'delivery' ? 'Delivery' : 'Pickup'}</span><span>{fee ? formatPrice(fee) : 'Free'}</span></div>
          <div className="summary-line checkout-total" aria-live="polite"><strong>Total</strong><strong>{formatPrice(subtotal + fee)}</strong></div>
          <button type="submit" className="button button-brand">Place demo order</button>
        </aside>
      </form>
    </>}
  </section>
}
