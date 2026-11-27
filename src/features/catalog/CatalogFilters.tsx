import { ChevronDown } from 'lucide-react'
import type { FilterGroup, FilterKey } from './filterOptions'

interface CatalogFiltersProps {
  groups: FilterGroup[]
  params: URLSearchParams
  toggle: (key: FilterKey, value: string) => void
}

export function CatalogFilters({ groups, params, toggle }: CatalogFiltersProps) {
  return <div className="filter-groups">
    {groups.map(({ key, title, sections }, index) => {
      const selected = params.getAll(key)
      const count = sections.flatMap((section) => section.options).filter(({ value }) => selected.includes(value)).length

      return <details className="filter-group" key={key} open={index === 0}>
        <summary>
          <span>{title}{count > 0 && <span className="filter-group-count"> ({count})</span>}</span>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        <div className="filter-group-content">
          {sections.map((section) => <fieldset className="filter-section" key={section.title ?? key}>
            <legend className={section.title ? undefined : 'visually-hidden'}>{section.title ?? title}</legend>
            <div className={key === 'size' ? 'filter-size-options' : 'filter-option-list'}>
              {section.options.map(({ value, label, swatch }) => (
                <label className={key === 'size' ? 'filter-size' : 'filter-option'} key={value}>
                  <input type="checkbox" checked={selected.includes(value)} onChange={() => toggle(key, value)} />
                  <span className="filter-option-label">
                    {swatch && <span className="filter-swatch" aria-hidden="true" style={{ backgroundColor: swatch }} />}
                    {label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>)}
        </div>
      </details>
    })}
  </div>
}
