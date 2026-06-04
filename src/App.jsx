// [Week 3] Route definitions — Angular equivalent: app-routing.module.ts (AppRoutingModule)
// Routes component replaces RouterModule.forRoot(routes)

import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './core/context/AuthContext'
import { ErrorBoundary } from './shared/ErrorBoundary/ErrorBoundary'
import Navbar from './shared/Navbar/Navbar'
import ProtectedRoute from './shared/ProtectedRoute'
import Login from './features/auth/Login/Login'
import ProductList from './features/products/ProductList/ProductList'
import ProductDetail from './features/products/ProductDetail/ProductDetail'
import Cart from './features/cart/Cart'
import Checkout from './features/checkout/Checkout'

export default function App() {
  return (
    // [Week 2] AuthProvider — Angular equivalent: AuthService with providedIn: 'root'
    // Wraps everything so auth state is accessible anywhere via useAuth()
    <AuthProvider>
      {/* [Week 4] ErrorBoundary — catches render errors in any child component
          Angular equivalent: ErrorHandler service (global, not component-scoped) */}
      <ErrorBoundary>
        <Navbar />
        <Routes>
          {/* Angular equivalent: { path: '', redirectTo: '/products', pathMatch: 'full' } */}
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />

          {/* [Week 3] ProtectedRoute — Angular equivalent: canActivate: [AuthGuard] on the route */}
          <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />

          {/* Angular equivalent: { path: '**', redirectTo: '/products' } */}
          <Route path="*" element={<Navigate to="/products" replace />} />
        </Routes>
      </ErrorBoundary>
    </AuthProvider>
  )
}
