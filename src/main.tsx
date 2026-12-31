import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AOS from 'aos'
import './style.css'
import 'aos/dist/aos.css'
import App from '@/App'
import { startGate } from '@/components/AppShell/gateController'
import { navigateInApp } from '@/router'

const CONTENT_READY_EVENT = 'seleris:content-ready'
const CONTENT_READY_FALLBACK_MS = 12000

AOS.init({
  duration: 700,
  easing: 'ease-out-cubic',
  once: true,
  offset: 60,
  startEvent: CONTENT_READY_EVENT,
  disableMutationObserver: true,
})

setTimeout(() => {
  document.dispatchEvent(new Event(CONTENT_READY_EVENT))
}, CONTENT_READY_FALLBACK_MS)

startGate(navigateInApp)

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
