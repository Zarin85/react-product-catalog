// [Week 2] useEffect — Angular equivalent: ngOnInit() lifecycle hook
// [Week 2] useRef — Angular equivalent: @ViewChild('searchInput') searchInputRef!: ElementRef
// [Week 4] useMemo — Angular equivalent: trackBy + OnPush; filtered list only recomputes when deps change
// [Week 4] useCallback — Angular equivalent: stable method reference passed to child via @Output
// [Week 4] React Query — replaces Observable + takeUntil(destroy$) subscription pattern
// [Week 4] React.memo on ProductCard — Angular equivalent: ChangeDetectionStrategy.OnPush

import { useState, useRef, useEffect, useMemo, useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { useProducts } from '../../../core/hooks/useProducts'
import { addToCart } from '../../../store/cartSlice'
import ProductCard from '../ProductCard/ProductCard'
import Spinner from '../../../shared/Spinner/Spinner'
import styles from './ProductList.module.css'

export default function ProductList() {
  // [Week 1] useState — Angular equivalent: searchTerm = ''; selectedCategory = '' class properties
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  // [Week 2] useRef — Angular equivalent: @ViewChild('searchInput') searchInputRef!: ElementRef
  const searchInputRef = useRef(null)

  // [Week 4] Redux dispatch — Angular equivalent: constructor(private cartService: CartService)
  const dispatch = useDispatch()

  // [Week 4] React Query — Angular equivalent:
  //   this.productService.getProducts().pipe(takeUntil(this.destroy$)).subscribe({
  //     next: res => { this.allProducts = res.products; this.loading = false },
  //     error: () => { this.error = '...'; this.loading = false }
  //   })
  // isLoading + error + data are automatic — no manual loading/error state or ngOnDestroy cleanup
  const { data, isLoading, error } = useProducts()

  // [Week 2] useEffect — Angular equivalent: ngOnInit() → setTimeout(() => searchInputRef.nativeElement.focus(), 0)
  // Runs after render when loading finishes — auto-focuses the search input
  useEffect(() => {
    if (!isLoading) {
      searchInputRef.current?.focus()
    }
  }, [isLoading])

  // [Week 4] useMemo — Angular equivalent: categories computed in ngOnInit, static after that
  // Recomputes only when data changes — not on every keystroke
  const categories = useMemo(
    () => [...new Set((data?.products ?? []).map(p => p.category))].sort(),
    [data]
  )

  // [Week 4] useMemo — Angular equivalent: applyFilters() called on every ngModelChange
  // Without useMemo, filtering would run on every render (including unrelated state changes)
  const filteredProducts = useMemo(() => {
    const all = data?.products ?? []
    return all.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = !selectedCategory || p.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [data, searchTerm, selectedCategory])

  // [Week 4] useCallback — Angular equivalent: stable bound method reference passed via @Output EventEmitter
  // Without useCallback, a new function is created each render → breaks React.memo on ProductCard
  const handleAddToCart = useCallback(
    product => dispatch(addToCart(product)),
    [dispatch]
  )

  // [Week 1] Conditional rendering — Angular equivalent: *ngIf="loading" / *ngIf="error"
  if (isLoading) return <Spinner />
  if (error) return <p className={styles.error}>Failed to load products. Please try again.</p>

  return (
    <div className={styles.page}>
      <div className={styles.filters}>
        {/* [Week 1] Controlled input — Angular equivalent: [(ngModel)]="searchTerm" (ngModelChange)="applyFilters()" */}
        <input
          ref={searchInputRef}
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Search products..."
          className={styles.searchInput}
        />

        {/* Controlled select — Angular equivalent: [(ngModel)]="selectedCategory" (ngModelChange)="applyFilters()" */}
        <select
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
          className={styles.categorySelect}
        >
          <option value="">All Categories</option>
          {/* [Week 1] Lists & keys — Angular equivalent: *ngFor="let cat of categories" */}
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <p className={styles.resultsCount}>
        {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
      </p>

      {/* [Week 1] Lists & keys — Angular equivalent: *ngFor="let product of filteredProducts; trackBy: trackByProduct"
          key prop is React's trackBy equivalent */}
      <div className={styles.grid}>
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
        ))}
      </div>

      {/* [Week 1] Conditional rendering — Angular equivalent: *ngIf="filteredProducts.length === 0" */}
      {filteredProducts.length === 0 && (
        <p className={styles.empty}>No products match your search.</p>
      )}
    </div>
  )
}
