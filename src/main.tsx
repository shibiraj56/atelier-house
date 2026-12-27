import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { AppProviders } from '@/app/providers/app-providers'
import '@/styles/index.css'

const root = createRoot(document.getElementById('root')!)
const loadingShell = (
  <div className="grid min-h-screen place-items-center bg-ivory text-xs uppercase tracking-[.16em] text-walnut">
    Loading Atelier House…
  </div>
)

root.render(
  <StrictMode>
    <AppProviders>{loadingShell}</AppProviders>
  </StrictMode>,
)

void import('@/app/router').then(({ router }) => {
  root.render(
    <StrictMode>
      <AppProviders>
        <RouterProvider router={router} />
      </AppProviders>
    </StrictMode>,
  )
})
