// [Week 3] useParams — Angular equivalent: this.route.snapshot.paramMap.get('id')
// [Week 4] React Query (useProduct) — Angular equivalent: productService.getProductById(id) + takeUntil
// [Week 1] useState — Angular equivalent: selectedImage, quantity, addedToCart class properties
// [Week 2] useEffect would be needed for side effects here, but React Query handles the fetch

import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useProduct } from '../../../core/hooks/useProduct'
import { addToCart } from '../../../store/cartSlice'
import Spinner from '../../../shared/Spinner/Spinner'
import styles from './ProductDetail.module.css'

export default function ProductDetail() {
  // [Week 3] useParams — Angular equivalent: this.route.snapshot.paramMap.get('id')
  const { id } = useParams()

  // [Week 4] Redux dispatch — Angular equivalent: constructor(private cartService: CartService)
  const dispatch = useDispatch()

  // [Week 4] React Query — Angular equivalent:
  //   ngOnInit() { this.productService.getProductById(id).pipe(takeUntil(this.destroy$)).subscribe(...) }
  //   ngOnDestroy() { this.destroy$.next(); this.destroy$.complete(); }
  // React Query handles cleanup automatically — no ngOnDestroy needed
  const { data: product, isLoading, error } = useProduct(Number(id))

  // [Week 1] useState — Angular equivalent:
  //   selectedImage = '';  quantity = 1;  addedToCart = false  (class properties)
  const [selectedImage, setSelectedImage] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  function handleAddToCart() {
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart(product))
    }
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  // [Week 1] Conditional rendering — Angular equivalent: *ngIf="loading" / *ngIf="error"
  if (isLoading) return <Spinner />
  if (error) return <p className={styles.error}>Product not found.</p>
  if (!product) return null

  // selectedImage falls back to thumbnail before user clicks a gallery image
  const displayImage = selectedImage ?? product.thumbnail

  return (
    <div className={styles.page}>
      {/* [Week 3] Link — Angular equivalent: routerLink="/products" */}
      <Link to="/products" className={styles.backLink}>← Back to Products</Link>

      <div className={styles.layout}>
        <div className={styles.imagesSection}>
          <img src={displayImage} alt={product.title} className={styles.mainImage} />
          <div className={styles.thumbnails}>
            {/* [Week 1] Lists & keys + event handling
                Angular equivalent: *ngFor + [class.active]="selectedImage === img" + (click)="selectedImage = img" */}
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={product.title}
                className={`${styles.thumb} ${displayImage === img ? styles.active : ''}`}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        </div>

        <div className={styles.infoSection}>
          <span className={styles.category}>{product.category}</span>
          <h1>{product.title}</h1>
          <p className={styles.description}>{product.description}</p>

          <div className={styles.meta}>
            <span className={styles.rating}>★ {product.rating.toFixed(1)}</span>
            {/* Dynamic class — Angular equivalent: [class.low]="product.stock < 10" */}
            <span className={`${styles.stock} ${product.stock < 10 ? styles.low : ''}`}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          <div className={styles.priceRow}>
            <span className={styles.price}>${product.price.toFixed(2)}</span>
            {/* [Week 1] Conditional rendering — Angular equivalent: *ngIf="product.discountPercentage > 0" */}
            {product.discountPercentage > 0 && (
              <span className={styles.discount}>
                {Math.round(product.discountPercentage)}% OFF
              </span>
            )}
          </div>

          <div className={styles.qtyRow}>
            {/* [Week 1] Event handling — Angular equivalent: (click)="changeQty(-1)" */}
            <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className={styles.qtyBtn}>−</button>
            <span className={styles.qty}>{quantity}</span>
            <button onClick={() => setQuantity(q => q + 1)} className={styles.qtyBtn}>+</button>
          </div>

          {/* [Week 1] Conditional text + disabled — Angular equivalent: [disabled]="product.stock === 0" */}
          <button
            className={styles.btnCart}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            {addedToCart ? '✓ Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}
