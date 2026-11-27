import { createContext, useContext, type ReactNode } from 'react'
import { productsById } from '../catalog/products'
import { useLocalStorage } from '../../shared/useLocalStorage'

const SavedContext = createContext<{ ids: string[]; toggle: (id: string) => void } | null>(null)

function parseIds(value: unknown) {
  return Array.isArray(value)
    ? [...new Set(value.filter((id): id is string => typeof id === 'string' && productsById.has(id)))]
    : []
}

export function SavedProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useLocalStorage<string[]>('mobi-saved-v1', [], parseIds)
  const toggle = (id: string) => setIds((previous) => previous.includes(id)
    ? previous.filter((savedId) => savedId !== id) : [...previous, id])

  return <SavedContext.Provider value={{ ids, toggle }}>{children}</SavedContext.Provider>
}

export function useSaved() {
  const saved = useContext(SavedContext)
  if (!saved) throw new Error('useSaved must be used inside SavedProvider')
  return saved
}
