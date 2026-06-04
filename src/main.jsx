// [Week 1] Entry point — React renders into a single DOM node
// Angular equivalent: main.ts → platformBrowserDynamic().bootstrapModule(AppModule)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { store } from './store'
import App from './App'
import './index.css'

// [Week 4] React Query client — Angular equivalent: HttpClientModule registered in AppModule
const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* [Week 3] BrowserRouter — Angular equivalent: RouterModule.forRoot(routes) in AppModule */}
    <BrowserRouter>
      {/* [Week 4] Redux Provider — Angular equivalent: services with providedIn: 'root' via NgModule */}
      <Provider store={store}>
        {/* [Week 4] QueryClientProvider — Angular equivalent: HttpClientModule */}
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </Provider>
    </BrowserRouter>
  </StrictMode>
)
