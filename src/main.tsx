import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import { TRPCProvider } from "@/providers/trpc"
import App from './App.tsx'
import { LocaleProvider } from '@/context/LocaleContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LocaleProvider>
        <TRPCProvider>
          <App />
        </TRPCProvider>
      </LocaleProvider>
    </BrowserRouter>
  </StrictMode>,
)
