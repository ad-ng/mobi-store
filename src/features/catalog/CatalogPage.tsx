import { SlidersHorizontal, X } from 'lucide-react'
import { useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CatalogFilters } from './CatalogFilters'
import { ProductGrid } from './ProductCard'
import { getCatalogFilters, type FilterKey } from './filterOptions'
import { categories, categoryPath, products } from './products'

function searchText(value: string) {
  return value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

export function CatalogPage() {
  const [params, setParams] = useSearchParams()
  const filterDialog = useRef<HTMLDialogElement>(null)
  const category = categories.find((entry) => entry.id === params.get('category'))
  const arrivals = params.get('new') === '1'
  const query = params.get('q')?.trim() ?? ''
  const sort = params.get('sort') ?? ''
  const terms = searchText(query).split(' ').filter(Boolean)
  const collection = products.filter((item) => {
    const categoryName = categories.find((entry) => entry.id === item.category)?.name
    const searchable = searchText(`${item.name} ${item.color} ${categoryName} ${item.description}`)
    return (!category || item.category === category.id) && (!arrivals || item.isNew) &&
      terms.every((term) => searchable.includes(term))
  })
  const filters = getCatalogFilters(collection, category, params)
  const selectedGroups = filters.map(({ key, sections }) => {
    const selected = params.getAll(key)
    return sections.flatMap(({ options }) => options
      .filter(({ value }) => selected.includes(value))
      .map((option) => ({ key, ...option })))
  })
  const applied = selectedGroups.flat()
  const items = collection.filter((item) =>
    selectedGroups.every((options) => !options.length || options.some(({ matches }) => matches(item))),
  )
  if (sort === 'price-asc') items.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') items.sort((a, b) => b.price - a.price)
  if (sort === 'name') items.sort((a, b) => a.name.localeCompare(b.name))

  function toggle(key: FilterKey, value: string) {
    const next = new URLSearchParams(params)
    if (next.getAll(key).includes(value)) next.delete(key, value)
    else next.append(key, value)
    setParams(next)
  }

  function clearFilters() {
    const next = new URLSearchParams(params)
    for (const { key } of filters) next.delete(key)
    setParams(next)
  }

  const resultCount = `${items.length} ${items.length === 1 ? 'item' : 'items'}`
  const filterProps = { groups: filters, params, toggle }

  return (
    <section className="container page-space">
      <p className="breadcrumbs"><Link to="/">Home</Link><span>/</span> Shop</p>
      <h1>{query ? 'Search results' : category?.name ?? (arrivals ? 'New arrivals' : 'Shop all')}</h1>
      {query && <p className="muted">Results for “{query}”</p>}
      <nav className="catalog-nav" aria-label="Shop categories">
        <Link className={!category && !arrivals && !query ? 'active' : ''} to="/shop">Shop all</Link>
        <Link className={arrivals ? 'active' : ''} to="/shop?new=1">New arrivals</Link>
        {categories.map((entry) => <Link key={entry.id} className={entry.id === category?.id ? 'active' : ''} to={categoryPath(entry)}>{entry.name}</Link>)}
      </nav>
      <div className="catalog-layout">
        {filters.length > 0 && <aside aria-label="Filters" className="filter-sidebar">
          <div className="filter-sidebar-heading"><SlidersHorizontal size={17} aria-hidden="true" /><h2>Filters</h2></div>
          <CatalogFilters {...filterProps} />
        </aside>}
        <div className="catalog-results">
          <div className="catalog-toolbar">
            {filters.length > 0 && <button className="button button-outline filter-toggle" type="button" aria-haspopup="dialog" aria-controls="catalog-filter-dialog" onClick={() => filterDialog.current?.showModal()}>
              <SlidersHorizontal size={16} aria-hidden="true" /> Filters {applied.length > 0 && `(${applied.length})`}
            </button>}
            <p className="catalog-result-count" role="status">{resultCount}</p>
            <label><span className="catalog-sort-label">Sort by</span> <select value={sort} onChange={(event) => {
              const next = new URLSearchParams(params)
              if (event.target.value) next.set('sort', event.target.value)
              else next.delete('sort')
              setParams(next)
            }}>
              <option value="">Featured</option>
              <option value="price-asc">Price low to high</option>
              <option value="price-desc">Price high to low</option>
              <option value="name">Name A–Z</option>
            </select></label>
          </div>
          {applied.length > 0 && <div className="applied" role="group" aria-label="Applied filters">
            {applied.map(({ key, value, label }) => <button type="button" key={`${key}-${value}`} onClick={() => toggle(key, value)} aria-label={`Remove ${label} filter`}>{label} <X size={14} /></button>)}
            <button className="filter-clear" type="button" onClick={clearFilters}>Clear all</button>
          </div>}
          {items.length ? <ProductGrid items={items} showNew={!arrivals} /> : <div className="empty-state">
            <h2>No matching items</h2>
            <p>Try a different search or remove a filter.</p>
            {applied.length > 0 ? <button className="button button-brand" type="button" onClick={clearFilters}>Clear filters</button> : <Link className="button button-brand" to="/shop">Shop all</Link>}
          </div>}
        </div>
      </div>
      <dialog className="filter-dialog" id="catalog-filter-dialog" ref={filterDialog} aria-labelledby="filter-dialog-title"
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
        <div className="filter-dialog-inner">
          <header className="filter-dialog-heading">
            <h2 id="filter-dialog-title">Filters</h2>
            <button type="button" className="icon-button" aria-label="Close filters" onClick={() => filterDialog.current?.close()}><X size={20} /></button>
          </header>
          <div className="filter-dialog-body"><CatalogFilters {...filterProps} /></div>
          <div className="filter-dialog-actions">
            <button type="button" className="button button-outline" onClick={clearFilters} disabled={!applied.length}>Clear all</button>
            <button type="button" className="button button-brand" onClick={() => filterDialog.current?.close()}>Show {resultCount}</button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
