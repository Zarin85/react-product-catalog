// [Week 2] Context API — Angular equivalent: auth.service.ts with providedIn: 'root'
//
// Angular AuthService → React Context mapping:
//   isLoggedIn$ = new BehaviorSubject<boolean>(...)  →  useState(user)
//   isLoggedIn (Observable)                          →  isLoggedIn (boolean from context)
//   login(email, password): boolean                  →  login() function in context
//   logout(): void                                   →  logout() function in context
//   get currentUser()                                →  user string from context
//
// [Week 2] Custom hook (useAuth) — Angular equivalent: injecting AuthService via constructor

import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // [Week 1] useState — Angular equivalent: BehaviorSubject initialized from localStorage
  const [user, setUser] = useState(() => localStorage.getItem('user'))

  function login(email, password) {
    if (email && password.length >= 4) {
      localStorage.setItem('user', email)
      setUser(email)
      return true
    }
    return false
  }

  function logout() {
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// [Week 2] Custom hook — Angular equivalent: constructor(private authService: AuthService)
// Any component can call useAuth() instead of subscribing to isLoggedIn$
export function useAuth() {
  return useContext(AuthContext)
}
