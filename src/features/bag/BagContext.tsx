import { createContext, useContext, useState, type ReactNode } from 'react'
import { productsById } from '../catalog/products'
import { useLocalStorage } from '../../shared/useLocalStorage'

interface BagLine {
  productId: string
  size: string
  quantity: number
}

export const maxQuantity = 10

function parseLines(value: unknown): BagLine[] {
  if (!Array.isArray(value)) return []
  return value.filter((line): line is BagLine =>
    line && typeof line.productId === 'string' && typeof line.size === 'string' &&
    productsById.get(line.productId)?.sizes.includes(line.size) &&
    Number.isInteger(line.quantity) && line.quantity > 0 && line.quantity <= maxQuantity,
  )
}

interface BagState {
  lines: BagLine[]
  count: number
  subtotal: number
  notice: string
  add: (productId: string, size: string) => void
  update: (productId: string, size: string, quantity: number) => void
  clear: () => void
}

const BagContext = createContext<BagState | null>(null)

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useLocalStorage<BagLine[]>('mobi-bag-v1', [], parseLines)
  const [notice, setNotice] = useState('')

  function add(productId: string, size: string) {
    const product = productsById.get(productId)
    if (!product?.sizes.includes(size)) return
    const current = lines.find((line) => line.productId === productId && line.size === size)
    if (current && current.quantity >= maxQuantity) {
      setNotice(`You can add up to ${maxQuantity} of this size.`)
      return
    }
    setLines((previous) => current
      ? previous.map((line) => line.productId === productId && line.size === size
        ? { ...line, quantity: Math.min(maxQuantity, line.quantity + 1) } : line)
      : [...previous, { productId, size, quantity: 1 }],
    )
    setNotice(`${product.name} added to your bag (${(current?.quantity ?? 0) + 1} in this size).`)
  }

  function update(productId: string, size: string, quantity: number) {
    setLines((previous) => previous.flatMap((line) => {
      if (line.productId !== productId || line.size !== size) return [line]
      return quantity > 0 ? [{ ...line, quantity: Math.min(quantity, maxQuantity) }] : []
    }))
  }

  return (
    <BagContext.Provider value={{
      lines, notice, add, update, clear: () => { setLines([]); setNotice('') },
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      subtotal: lines.reduce((sum, line) => sum + productsById.get(line.productId)!.price * line.quantity, 0),
    }}>
      {children}
    </BagContext.Provider>
  )
}

export function useBag() {
  const bag = useContext(BagContext)
  if (!bag) throw new Error('useBag must be used inside BagProvider')
  return bag
}
