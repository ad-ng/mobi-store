import { storePhones, whatsappUrl } from './storeDetails'

export function WhatsAppLink({ className }: { className: string }) {
  return <a className={className} href={whatsappUrl} target="_blank" rel="noopener noreferrer"
    aria-label="Chat with Mobi Store on WhatsApp" title="Chat on WhatsApp">
    <img src="/icons/whatsapp.svg" width="20" height="20" alt="" />
    <span className="whatsapp-label">Chat on WhatsApp</span>
  </a>
}

export function StorePhones() {
  return <ul className="store-phones" aria-label="Store phone numbers">
    {storePhones.map(({ display, international }) => <li key={international}>
      <a href={`tel:${international}`}>{display}</a>
    </li>)}
  </ul>
}
