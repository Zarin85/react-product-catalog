// [Week 2] Custom hook — Angular equivalent: injecting ProductService in a component
// [Week 4] React Query (useQuery) — Angular equivalent: ProductService.getProductById(id)
//
// Angular pattern replaced:
//   this.productService.getProductById(id)
//     .pipe(takeUntil(this.destroy$))
//     .subscribe({ next: p => { this.product = p }, error: () => { this.error = '...' } })
//
// queryKey: ['product', id] — each product is cached separately by id

import { useQuery } from '@tanstack/react-query'

async function fetchProduct(id) {
  const res = await fetch(`https://dummyjson.com/products/${id}`)
  if (!res.ok) throw new Error('Product not found')
  return res.json()
}

export function useProduct(id) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProduct(id),
    enabled: !!id,  // don't fetch if id is undefined/null
  })
}
