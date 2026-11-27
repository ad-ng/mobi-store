import { ArrowRight, ChevronRight, Heart, Menu, Search, ShoppingCart, X } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useBag } from '../features/bag/BagContext'
import { categories, categoryPath } from '../features/catalog/products'
import { StorePhones, WhatsAppLink } from '../shared/StoreContact'
import { storeLocation } from '../shared/storeDetails'

const navigation = [
  { label: 'New Arrivals', to: '/shop?new=1' },
  ...categories.map((category) => ({ label: category.name, to: categoryPath(category) })),
]

function Wordmark() {
  return <span className="wordmark">mobi<span> store</span></span>
}

function StoreHeader() {
  const { count } = useBag()
  const [panel, setPanel] = useState<'search' | 'menu' | null>(null)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const params = new URLSearchParams(search)
  const category = categories.find((entry) => entry.id === params.get('category'))
  const activePage = category ? categoryPath(category) : params.get('new') === '1' ? '/shop?new=1' : '/shop'

  function activeLink(to: string) {
    return pathname === '/shop' && to === activePage ? 'page' : undefined
  }

  function closePanel(restoreFocus = false) {
    if (restoreFocus && panel) document.getElementById(`toggle-${panel}`)?.focus()
    setPanel(null)
  }

  function followPanelLink() {
    closePanel()
    document.getElementById('content')?.focus({ preventScroll: true })
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!query.trim()) return
    followPanelLink()
    navigate(`/shop?${new URLSearchParams({ q: query.trim() })}`)
  }

  function toggle(next: 'search' | 'menu') {
    setPanel((previous) => previous === next ? null : next)
  }

  return <header className="store-header" onKeyDown={(event) => {
    if (event.key === 'Escape' && panel) {
      event.preventDefault()
      closePanel(true)
    }
  }}>
    {panel && <div className={panel === 'menu' ? 'header-backdrop mobile-backdrop' : 'header-backdrop'} aria-hidden="true" onClick={() => closePanel(true)} />}
    <Link className="announcement" to="/info/delivery" onClick={() => closePanel()}>
      <span>{storeLocation} · Delivery available</span> <ArrowRight size={13} aria-hidden="true" />
    </Link>
    <div className="container header-row">
      <button type="button" id="toggle-menu" className="icon-button menu-button" aria-label="Menu" aria-expanded={panel === 'menu'} aria-controls="mobile-menu" onClick={() => toggle('menu')}>
        {panel === 'menu' ? <X size={21} /> : <Menu size={21} />}
      </button>
      <Link to="/" className="brand-link" aria-label="Mobi Store home" onClick={() => setPanel(null)}><Wordmark /></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(({ label, to }) => <Link key={to} to={to} aria-current={activeLink(to)} onClick={() => closePanel()}>{label}</Link>)}
      </nav>
      <div className="header-actions">
        <button type="button" id="toggle-search" className="icon-button" aria-label="Search" aria-expanded={panel === 'search'} aria-controls="store-search" onClick={() => toggle('search')}>
          {panel === 'search' ? <X size={21} /> : <Search size={21} />}
        </button>
        <Link className="icon-button header-saved" to="/saved" aria-label="Saved items" onClick={() => setPanel(null)}><Heart size={21} /></Link>
        <Link className="icon-button cart-link" to="/bag" aria-label={`Shopping cart, ${count} ${count === 1 ? 'item' : 'items'}`}
          aria-current={pathname === '/bag' ? 'page' : undefined} onClick={() => closePanel()}>
          <ShoppingCart size={22} aria-hidden="true" />
          <span className="cart-count" aria-hidden="true">{count > 99 ? '99+' : count}</span>
        </Link>
      </div>
    </div>
    <div className="header-panel mobile-panel" id="mobile-menu" hidden={panel !== 'menu'}>
      <nav className="mobile-nav container" aria-label="Main navigation">
        <Link to="/shop" onClick={followPanelLink}>Shop all <ChevronRight size={16} /></Link>
        {navigation.map(({ label, to }) => <Link key={to} to={to} aria-current={activeLink(to)} onClick={followPanelLink}>{label} <ChevronRight size={16} /></Link>)}
        <Link to="/saved" onClick={followPanelLink}>Saved items <Heart size={16} /></Link>
      </nav>
    </div>
    <div className="header-panel" id="store-search" hidden={panel !== 'search'}>
      {panel === 'search' && <form className="search-panel container" role="search" onSubmit={submit}>
        <label htmlFor="search-input">Search the shop</label>
        <div>
          <input id="search-input" type="search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try hoodie, chinos or sneakers" required />
          <button className="button button-brand" type="submit">Search</button>
        </div>
      </form>}
    </div>
  </header>
}

export function StoreLayout() {
  const { pathname, hash, search } = useLocation()
  const params = new URLSearchParams(search)
  const category = params.get('category')
  const query = params.get('q')
  const newArrivals = params.get('new')

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash, category, query, newArrivals])

  return <>
    <a className="skip-link" href="#content">Skip to content</a>
    <StoreHeader />
    <WhatsAppLink className="button floating-whatsapp" />
    <main id="content" tabIndex={-1}><Outlet /></main>
    <footer className="site-footer">
      <div className="container footer-content">
        <div>
          <Link className="brand-link" to="/" aria-label="Mobi Store home"><Wordmark /></Link>
          <address className="footer-address">
            <Link to="/info/delivery#shop-location">{storeLocation}, Kigali</Link>
            <StorePhones />
          </address>
        </div>
        <nav aria-label="Shop"><h2>Shop</h2><Link to="/shop">Shop all</Link><Link to="/shop?new=1">New arrivals</Link><Link to="/saved">Saved items</Link></nav>
        <nav aria-label="Store information"><h2>Information</h2><Link to="/info/about">About Mobi Store</Link><Link to="/info/delivery">Delivery & returns</Link><Link to="/info/size-guide">Size guide</Link></nav>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Mobi Store</span><span>Rwanda · RWF</span></div>
    </footer>
  </>
}
