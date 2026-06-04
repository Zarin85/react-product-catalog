// [Week 1] Component + Props — Angular equivalent: ProductCardComponent
//   @Input() product!: Product       →  { product } prop
//   @Output() addToCart = new EventEmitter<Product>()  →  { onAddToCart } callback prop
//
// [Week 4] React.memo — Angular equivalent: ChangeDetectionStrategy.OnPush
//   Prevents re-render when parent re-renders but this component's props haven't changed.
//   Only effective when the parent passes a stable onAddToCart via useCallback — both are needed.

import { memo } from 'react'
import { Link } from 'react-router-dom'
import styles from './ProductCard.module.css'

// memo() wraps the component — Angular equivalent: changeDetection: ChangeDetectionStrategy.OnPush
const ProductCard = memo(function ProductCard({ product, onAddToCart }) {
  return (
    <div className={styles.card}>
      {/* [Week 3] Link — Angular equivalent: [routerLink]="['/products', product.id]" */}
      <Link to={`/products/${product.id}`} className={styles.imgLink}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className={styles.img}
          loading="lazy"
        />
      </Link>

      <div className={styles.body}>
        {/* [Week 1] JSX expression — Angular equivalent: {{ product.category }} */}
        <span className={styles.category}>{product.category}</span>
        <Link to={`/products/${product.id}`} className={styles.title}>
          {product.title}
        </Link>

        <div className={styles.footer}>
          <span className={styles.price}>${product.price.toFixed(2)}</span>
          {/* [Week 1] Event handling — Angular equivalent: (click)="onAddToCart()" → addToCart.emit(product) */}
          <button className={styles.btnAdd} onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
})

export default ProductCard
