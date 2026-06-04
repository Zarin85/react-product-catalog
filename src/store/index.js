// [Week 4] Redux Toolkit store — Angular equivalent: NgModule providers / root-level services
// configureStore combines all slices — Angular equivalent: AppModule imports array

import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice'

export const store = configureStore({
  reducer: {
    // cart slice — Angular equivalent: CartService registered in AppModule providers
    cart: cartReducer,
  },
})
