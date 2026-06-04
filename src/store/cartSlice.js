// [Week 4] Redux Toolkit slice — Angular equivalent: cart.service.ts (BehaviorSubject-based)
//
// Angular CartService → React Redux mapping:
//   cartItems$ = new BehaviorSubject<CartItem[]>([])  →  initialState: { items: [] }
//   addToCart(product)                                →  addToCart reducer
//   removeFromCart(productId)                         →  removeFromCart reducer
//   updateQuantity(productId, quantity)               →  updateQuantity reducer
//   clearCart()                                       →  clearCart reducer
//   get totalItems()                                  →  selectCartCount selector
//   get totalPrice()                                  →  selectCartTotal selector

import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart(state, action) {
      const existing = state.items.find(item => item.product.id === action.payload.id)
      if (existing) {
        // Immer lets us mutate state directly — Angular equivalent: cartItems$.next([...mapped])
        existing.quantity += 1
      } else {
        state.items.push({ product: action.payload, quantity: 1 })
      }
    },

    removeFromCart(state, action) {
      state.items = state.items.filter(item => item.product.id !== action.payload)
    },

    updateQuantity(state, action) {
      const { productId, quantity } = action.payload
      if (quantity <= 0) {
        state.items = state.items.filter(item => item.product.id !== productId)
        return
      }
      const item = state.items.find(item => item.product.id === productId)
      if (item) item.quantity = quantity
    },

    clearCart(state) {
      state.items = []
    },
  },
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer

// Selectors — Angular equivalent: CartService getters (totalItems, totalPrice)
// Used with useSelector() in components
export const selectCartItems = state => state.cart.items
export const selectCartCount = state =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
export const selectCartTotal = state =>
  state.cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
