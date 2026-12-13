import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'

// Import Fontsource Inter and JetBrains Mono fonts locally
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/inter/800.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import '@fontsource/jetbrains-mono/600.css'

import './index.css'

// Pages are pre-rendered at slash-less paths (/projects). Hosts may also serve /projects/,
// so normalise before hydrating; otherwise route-dependent markup (active nav link) would differ.
if (location.pathname.length > 1 && location.pathname.endsWith('/')) {
  history.replaceState(history.state, '', location.pathname.replace(/\/+$/, '') + location.search + location.hash)
}

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Production pages are pre-rendered (scripts/prerender.mjs), so attach to the existing HTML.
// Render from scratch instead on the dev server (empty #root) and on 404.html, which is served at
// arbitrary URLs and so can't match what this URL would render.
if (container.hasChildNodes() && !container.hasAttribute('data-not-found')) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
