// [Week 3] React Hook Form — Angular equivalent: CheckoutComponent with FormBuilder + Validators
//
// Angular → React form mapping:
//   this.fb.group({ fullName: ['', [Validators.required, Validators.minLength(3)]] })
//     →  register('fullName', { required: true, minLength: { value: 3, message: '...' } })
//   Validators.pattern(/^\d{16}$/)  →  pattern: { value: /^\d{16}$/, message: '...' }
//   checkoutForm.invalid             →  react-hook-form handles internally via handleSubmit
//
// [Week 4] Redux clearCart — Angular equivalent: this.cartService.clearCart()
// [Week 1] useState (submitted) — Angular equivalent: submitted = false class property

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart, selectCartTotal } from '../../store/cartSlice'
import styles from './Checkout.module.css'

export default function Checkout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  // [Week 4] useSelector — Angular equivalent: this.total = this.cartService.totalPrice
  const total = useSelector(selectCartTotal)
  // [Week 1] useState — Angular equivalent: submitted = false class property
  const [submitted, setSubmitted] = useState(false)

  // [Week 3] useForm — Angular equivalent: this.fb.group({ ... })
  const { register, handleSubmit, formState: { errors } } = useForm()

  function onSubmit() {
    dispatch(clearCart())
    setSubmitted(true)
  }

  // [Week 1] Conditional rendering — Angular equivalent: *ngIf="submitted"
  if (submitted) {
    return (
      <div className={styles.page}>
        <div className={styles.success}>
          <div className={styles.successIcon}>✓</div>
          <h2>Order Placed!</h2>
          <p>Thank you for your purchase. Your order has been confirmed.</p>
          <button onClick={() => navigate('/products')} className={styles.btnHome}>
            Back to Products
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <h1>Checkout</h1>

      {/* handleSubmit — Angular equivalent: (ngSubmit)="onSubmit()" [formGroup]="checkoutForm" */}
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <div className={styles.section}>
          <h2>Shipping Information</h2>

          <div className={styles.field}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              {...register('fullName', {
                required: true,
                minLength: { value: 3, message: 'Enter your full name (min 3 characters)' },
              })}
            />
            {errors.fullName && (
              <span className={styles.error}>{errors.fullName.message || 'Required'}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              {...register('email', {
                required: true,
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
              })}
            />
            {errors.email && (
              <span className={styles.error}>{errors.email.message || 'Required'}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>Address</label>
            <input
              type="text"
              placeholder="123 Main St"
              {...register('address', {
                required: true,
                minLength: { value: 10, message: 'Enter a full address (min 10 characters)' },
              })}
            />
            {errors.address && (
              <span className={styles.error}>{errors.address.message || 'Required'}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>City</label>
            <input
              type="text"
              placeholder="New York"
              {...register('city', { required: 'City is required' })}
            />
            {errors.city && <span className={styles.error}>{errors.city.message}</span>}
          </div>
        </div>

        <div className={styles.section}>
          <h2>Payment Details</h2>

          <div className={styles.field}>
            <label>Card Number</label>
            <input
              type="text"
              placeholder="16-digit number"
              maxLength={16}
              {...register('cardNumber', {
                required: true,
                pattern: { value: /^\d{16}$/, message: 'Enter a valid 16-digit card number' },
              })}
            />
            {errors.cardNumber && (
              <span className={styles.error}>{errors.cardNumber.message || 'Required'}</span>
            )}
          </div>

          <div className={styles.row2}>
            <div className={styles.field}>
              <label>Expiry (MM/YY)</label>
              <input
                type="text"
                placeholder="MM/YY"
                maxLength={5}
                {...register('expiry', {
                  required: true,
                  pattern: { value: /^\d{2}\/\d{2}$/, message: 'Format: MM/YY' },
                })}
              />
              {errors.expiry && (
                <span className={styles.error}>{errors.expiry.message || 'Required'}</span>
              )}
            </div>

            <div className={styles.field}>
              <label>CVV</label>
              <input
                type="text"
                placeholder="123"
                maxLength={3}
                {...register('cvv', {
                  required: true,
                  pattern: { value: /^\d{3}$/, message: '3-digit CVV required' },
                })}
              />
              {errors.cvv && (
                <span className={styles.error}>{errors.cvv.message || 'Required'}</span>
              )}
            </div>
          </div>
        </div>

        <div className={styles.orderTotal}>
          Order Total: <strong>${total.toFixed(2)}</strong>
        </div>

        <button type="submit" className={styles.btnSubmit}>Place Order</button>
      </form>
    </div>
  )
}
