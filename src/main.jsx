import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './fonts.css'
import './index.css'
import App from './App.jsx'

// A deploy replaces the hashed chunk files. A tab that is still open then asks for a file that no
// longer exists and the route breaks with "Failed to fetch dynamically imported module". Reload once
// so the browser picks up the current build, and never loop: the flag is cleared a few seconds after
// a clean start, so the next deploy can retry again.
const CHUNK_KEY = 't49-chunk-retry'
window.addEventListener('vite:preloadError', (event) => {
  let already = false
  try { already = sessionStorage.getItem(CHUNK_KEY) === '1' } catch { already = Boolean(window.__t49ChunkRetried) }
  if (already) return
  try { sessionStorage.setItem(CHUNK_KEY, '1') } catch { window.__t49ChunkRetried = true }
  event.preventDefault()
  window.location.reload()
})

const root = document.getElementById('root')
const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>

// Public pages have build-time HTML. Keep client-only routes working too.
// /learn/dashboard is served the home page's static HTML, so hydrating would mismatch.
const clientOnly = window.location.pathname.replace(/\/+$/, '') === '/learn/dashboard'
if (root.hasChildNodes() && !clientOnly) {
  hydrateRoot(root, app)
} else {
  root.textContent = ''
  createRoot(root).render(app)
}

// The app is up: forget the retry flag so a later deploy can reload once again.
setTimeout(() => { try { sessionStorage.removeItem(CHUNK_KEY) } catch { window.__t49ChunkRetried = false } }, 5000)
