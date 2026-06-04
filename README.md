# ShopZone — React Product Catalog

The React version of the Angular Product Catalog, built as the **Week 4** project in a 4-week Angular-to-React learning curriculum. Every Angular pattern has a React equivalent — comments throughout the code map each one explicitly.

## Running Locally

```bash
npm install
npm run dev
```

Navigate to `http://localhost:5173`. Login with any email + any password (4+ chars).

## Stack

| Tool | Purpose | Angular Equivalent |
| --- | --- | --- |
| Vite + React 18 | Build tool + UI library | Angular CLI + Angular |
| React Router v6 | Client-side routing | RouterModule + AppRoutingModule |
| React Query v5 | Data fetching + caching | HttpClient + RxJS Observables |
| Redux Toolkit | Global cart state | BehaviorSubject service (CartService) |
| React Hook Form | Form handling + validation | ReactiveFormsModule + FormBuilder |
| CSS Modules | Scoped component styles | component.css (styleUrl) |

## Pages & Routes

| Route | Component | Protected |
| --- | --- | --- |
| `/products` | ProductList | No |
| `/products/:id` | ProductDetail | No |
| `/cart` | Cart | No |
| `/checkout` | Checkout | Yes (ProtectedRoute) |
| `/login` | Login | No |

## Curriculum Topic Coverage

Each file has inline comments in the format `// [Week N] Topic — Angular equivalent: ...`

### Week 1 — Core Building Blocks
- JSX expressions replacing `{{ }}` interpolation
- `useState` replacing class properties (`searchTerm = ''`, `loading = true`)
- Props + callback props replacing `@Input()` / `@Output()` + `EventEmitter`
- Event handlers replacing `(click)`, `(ngModelChange)`
- Conditional rendering replacing `*ngIf`
- Lists with `key` prop replacing `*ngFor` + `trackBy`

### Week 2 — Hooks & State Management
- `useEffect` replacing `ngOnInit()` / `ngOnDestroy()` lifecycle hooks
- `useRef` replacing `@ViewChild('searchInput') searchInputRef!: ElementRef`
- Custom hooks (`useProducts`, `useProduct`) replacing injectable services
- Context API (`AuthContext`) replacing `AuthService` with `providedIn: 'root'`

### Week 3 — Architecture & Forms
- Feature-based folder structure mirroring the Angular app
- React Hook Form replacing `ReactiveFormsModule` + `FormBuilder` + `Validators`
- React Router (`useParams`, `useNavigate`, `NavLink`) replacing `ActivatedRoute`, `Router`, `routerLink`
- `ProtectedRoute` component replacing `AuthGuard` implementing `CanActivate`

### Week 4 — Advanced & Real-world
- `useMemo` for filtered product list — replacing `applyFilters()` called on every `ngModelChange`
- `useCallback` for stable `onAddToCart` ref — enables `React.memo` on `ProductCard`
- `React.memo` on `ProductCard` — replacing `ChangeDetectionStrategy.OnPush`
- **Redux Toolkit** (`cartSlice`) replacing `CartService` (BehaviorSubject-based shared state)
- **React Query** (`useQuery`) replacing `HttpClient` + `.pipe(takeUntil(destroy$)).subscribe()`
- **Error Boundary** (class component) catching render errors — replacing Angular's `ErrorHandler`

## Project Structure

```
src/
├── store/
│   ├── index.js          Redux store setup
│   └── cartSlice.js      Cart state + actions + selectors
├── core/
│   ├── context/
│   │   └── AuthContext.jsx   Auth state + useAuth hook
│   └── hooks/
│       ├── useProducts.js    React Query hook — fetch all products
│       └── useProduct.js     React Query hook — fetch single product
├── shared/
│   ├── ErrorBoundary/    Week 4: catches render errors
│   ├── Navbar/           Cart badge (Redux) + auth toggle (Context)
│   ├── Spinner/          Reusable loading indicator
│   └── ProtectedRoute.jsx  Week 3: guards /checkout
└── features/
    ├── auth/Login/       Week 3: React Hook Form login
    ├── products/
    │   ├── ProductList/  Week 2+4: useRef, useMemo, useCallback, React Query
    │   ├── ProductCard/  Week 4: React.memo + useCallback
    │   └── ProductDetail/ Week 3+4: useParams, React Query
    ├── cart/             Week 4: Redux useSelector + useDispatch
    └── checkout/         Week 3+4: React Hook Form + Redux clearCart
```

## API

Products are fetched from **[dummyjson.com](https://dummyjson.com/products?limit=100)** — a free fake product REST API with real images, categories, ratings, and stock data.

## Angular Source

The Angular version this was converted from lives at `../angular-product-catalog`.
