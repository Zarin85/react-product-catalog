// [Week 4] Redux useSelector / useDispatch — Angular equivalent: CartComponent injecting CartService
//
// Angular CartComponent → React mapping:
//   this.items$ = cartService.items$           →  useSelector(selectCartItems)
//   get totalPrice() { cartService.totalPrice }→  useSelector(selectCartTotal)
//   updateQuantity(id, qty)                    →  dispatch(updateQuantity({ productId, quantity }))
//   removeItem(id)                             →  dispatch(removeFromCart(id))
//   trackByItem(_i, item) { item.product.id }  →  key={item.product.id} on the map

import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import {
  removeFromCart,
  updateQuantity,
  selectCartItems,
  selectCartTotal,
} from '../../store/cartSlice'
import styles from './Cart.module.css'

export default function Cart() {
  // [Week 4] useSelector — Angular equivalent: this.items$ | async (subscribed in template)
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)
  const dispatch = useDispatch()

  // [Week 1] Conditional rendering — Angular equivalent: *ngIf="items.length === 0"
  if (items.length === 0) {
    return (
      <div className={styles.page}>
        <h1>Shopping Cart</h1>
        <div className={styles.emptyCart}>
          <p>Your cart is empty.</p>
          {/* [Week 3] Link — Angular equivalent: routerLink="/products" */}
          <Link to="/products" className={styles.btnShop}>Browse Products</Link>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <h1>Shopping Cart</h1>
      <div className={styles.layout}>
        <div className={styles.items}>
          {/* [Week 1] Lists & keys — Angular equivalent: *ngFor="let item of items; trackBy: trackByItem" */}
          {items.map(item => (
            <div key={item.product.id} className={styles.item}>
              <img
                src={item.product.thumbnail}
                alt={item.product.title}
                className={styles.itemImg}
              />
              <div className={styles.itemInfo}>
                <Link to={`/products/${item.product.id}`} className={styles.itemTitle}>
                  {item.product.title}
                </Link>
                <span className={styles.itemPrice}>${item.product.price.toFixed(2)}</span>
              </div>

              <div className={styles.itemQty}>
                {/* [Week 1] Event handling — Angular equivalent: (click)="updateQuantity(item.product.id, item.quantity - 1)" */}
                <button
                  className={styles.qtyBtn}
                  onClick={() => dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity - 1 }))}
                >−</button>
                <span>{item.quantity}</span>
                <button
                  className={styles.qtyBtn}
                  onClick={() => dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity + 1 }))}
                >+</button>
              </div>

              <span className={styles.subtotal}>
                ${(item.product.price * item.quantity).toFixed(2)}
              </span>

              <button
                className={styles.btnRemove}
                onClick={() => dispatch(removeFromCart(item.product.id))}
              >✕</button>
            </div>
          ))}
        </div>

        <div className={styles.summary}>
          <h2>Order Summary</h2>
          <div className={styles.summaryRow}>
            <span>Total</span>
            <span className={styles.total}>${total.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className={styles.btnCheckout}>Proceed to Checkout</Link>
          <Link to="/products" className={styles.btnContinue}>Continue Shopping</Link>
        </div>
      </div>
    </div>
  )
}
