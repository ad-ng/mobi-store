import { useEffect, useState } from 'react'

export function useLocalStorage<T>(key: string, fallback: T, validate: (value: unknown) => T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored === null ? fallback : validate(JSON.parse(stored))
    } catch {
      return fallback
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Shopping remains available for the session if storage is disabled.
    }
  }, [key, value])

  return [value, setValue] as const
}
