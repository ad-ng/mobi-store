import { Link, useParams } from 'react-router-dom'
import { formatPrice } from '../../shared/money'
import { deliveryFee, freeDeliveryMinimum } from '../checkout/delivery'
import { StorePhones, WhatsAppLink } from '../../shared/StoreContact'
import { storeLocation } from '../../shared/storeDetails'

export function InfoPage() {
  const { topic } = useParams()
  if (topic === 'delivery') return <article className="container page-space prose">
    <h1>Delivery & returns</h1>
    <div className="store-contact-panel">
      <h2 id="shop-location">Shop location</h2>
      <address>{storeLocation}, Kigali, Rwanda</address>
      <h2>Delivery available</h2>
      <p>Call or message the shop to arrange delivery.</p>
      <StorePhones />
      <WhatsAppLink className="button button-outline" />
    </div>
    <h2>Demo checkout</h2>
    <p>The demo uses a sample delivery fee of {formatPrice(deliveryFee)}, waived at {formatPrice(freeDeliveryMinimum)}. It also includes a free pickup option.</p>
    <h2 id="returns">Returns & exchanges</h2>
    <p>The demo uses a sample return window of 14 days after delivery. Contact the shop for its current return terms.</p>
  </article>
  if (topic === 'size-guide') return <article className="container page-space prose">
    <h1>Size guide</h1>
    <p>Use a soft tape to measure around your chest and natural waist. These are sample measurements for the demo catalog.</p>
    <table>
      <caption>T-shirts and hoodies · chest measurements</caption>
      <thead><tr><th scope="col">Size</th><th scope="col">Chest (cm)</th></tr></thead>
      <tbody>{[['XS', '84–89'], ['S', '90–95'], ['M', '96–101'], ['L', '102–107'], ['XL', '108–113']].map(([size, chest]) =>
        <tr key={size}><th scope="row">{size}</th><td>{chest}</td></tr>,
      )}</tbody>
    </table>
    <h2>Pants</h2>
    <p>Chino and jean sizes are waist measurements in inches. Measure where you normally wear the waistband.</p>
    <h2>Shoes</h2>
    <p>Shoes are listed in EU sizes. Use the EU size on a pair of sneakers that already fits you.</p>
    <h2>Belts and caps</h2>
    <p>For belts, measure from the buckle pin to the hole you usually use and choose the closest size in centimetres. The cap has an adjustable strap.</p>
  </article>
  if (topic === 'about') return <article className="container page-space prose">
    <h1>About Mobi Store</h1>
    <p>Mobi Store is a men’s clothing shop in {storeLocation}, Kigali, Rwanda. The collection includes T-shirts, hoodies, pants, shoes, caps and belts.</p>
    <Link className="button button-brand" to="/shop">Shop the collection</Link>
  </article>
  return <NotFoundPage />
}

export function NotFoundPage() {
  return <section className="container page-space">
    <h1>Page not found</h1><p>That page may have moved.</p>
    <Link className="button button-brand" to="/shop">Back to the shop</Link>
  </section>
}
