// [Week 2] Context consumption — Angular equivalent: NavbarComponent constructor injection
//   constructor(private authService: AuthService, private cartService: CartService)
// [Week 4] Redux useSelector — Angular equivalent: cartService.items$.pipe(map(...)) | async

import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useAuth } from '../../core/context/AuthContext'
import { selectCartCount } from '../../store/cartSlice'
import styles from './Navbar.module.css'

export default function Navbar() {
  // [Week 2] useAuth — Angular equivalent: private authService: AuthService (injected)
  const { isLoggedIn, logout } = useAuth()

  // [Week 4] useSelector — Angular equivalent: this.cartCount$ = cartService.items$.pipe(map(items => total))
  const cartCount = useSelector(selectCartCount)

  return (
    <nav className={styles.navbar}>
      {/* NavLink — Angular equivalent: routerLink + routerLinkActive */}
      <NavLink to="/products" className={styles.brand}>ShopZone</NavLink>

      <div className={styles.links}>
        <NavLink
          to="/products"
          className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
        >
          Products
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
        >
          Cart
          {/* [Week 1] Conditional rendering — Angular equivalent: *ngIf="(cartCount$ | async) as count" */}
          {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
        </NavLink>

        {/* [Week 1] Conditional rendering — Angular equivalent:
            *ngIf="isLoggedIn$ | async; else loginBtn" / <ng-template #loginBtn> */}
        {isLoggedIn ? (
          <button onClick={logout} className={styles.logoutBtn}>Logout</button>
        ) : (
          <NavLink
            to="/login"
            className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
          >
            Login
          </NavLink>
        )}
      </div>
    </nav>
  )
}
