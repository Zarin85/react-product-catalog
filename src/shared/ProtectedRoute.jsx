// [Week 3] Protected Route — Angular equivalent: AuthGuard implementing CanActivate
//
// Angular pattern:
//   canActivate(): boolean {
//     if (this.authService.isLoggedIn) return true;
//     this.router.navigate(['/login']);
//     return false;
//   }
//
// React pattern: wrap the route element — if not logged in, redirect to /login

import { Navigate } from 'react-router-dom'
import { useAuth } from '../core/context/AuthContext'

export default function ProtectedRoute({ children }) {
  // [Week 2] useAuth — Angular equivalent: constructor(private authService: AuthService)
  const { isLoggedIn } = useAuth()

  // [Week 1] Conditional rendering — returns different element based on auth state
  return isLoggedIn ? children : <Navigate to="/login" replace />
}
