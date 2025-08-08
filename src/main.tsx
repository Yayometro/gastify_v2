import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { RouterProvider } from 'react-router-dom'
import { router } from './pages/router'
import { ThemeProvider } from './providers/theme-provider'
import "./i18n"

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      {/* <Suspense fallback={<div>cargando...</div>}> */}
        <ThemeProvider>
            <RouterProvider router={router} />
        </ThemeProvider>
      {/* </Suspense> */}
    </QueryClientProvider>
  </StrictMode>,
)
