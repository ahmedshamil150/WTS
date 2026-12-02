import { useEffect, useState } from 'react'
import { api } from '../api'
import type { Product } from '../admin/types'

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    api<Product[]>('/products')
      .then((rows) => { if (active) setProducts(rows) })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : 'Products could not be loaded.')
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [reloadKey])

  return {
    products,
    loading,
    error,
    retry: () => setReloadKey((key) => key + 1),
  }
}
