// [Week 2] Custom hook — Angular equivalent: ProductService method wrapped for reuse
// [Week 4] React Query (useQuery) — Angular equivalent: ProductService.getProducts()
//
// Angular pattern replaced:
//   this.productService.getProducts()
//     .pipe(takeUntil(this.destroy$))
//     .subscribe({
//       next: res => { this.allProducts = res.products; this.loading = false },
//       error: () => { this.error = '...'; this.loading = false }
//     })
//
// React Query gives us isLoading, error, data automatically — no manual state needed.
// Results are also cached: navigating away and back does NOT refetch unnecessarily.

import { useQuery } from '@tanstack/react-query'

async function fetchProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=100')
  if (!res.ok) throw new Error('Failed to load products')
  return res.json()
}

export function useProducts() {
  return useQuery({
    queryKey: ['products'],   // cache key — Angular equivalent: the Observable stream identity
    queryFn: fetchProducts,
  })
}
