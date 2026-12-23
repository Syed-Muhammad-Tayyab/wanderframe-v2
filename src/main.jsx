import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import SmoothScroll from './lib/SmoothScroll'
import App from './App'
import '@fontsource-variable/bricolage-grotesque/standard.css'
import '@fontsource-variable/newsreader/opsz.css'
import '@fontsource-variable/newsreader/opsz-italic.css'
import './styles/index.css'

if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

// GitHub Pages serves /about as /about/ — drop the slash so routes and links match everywhere.
const base = import.meta.env.BASE_URL
if (location.pathname.length > base.length && location.pathname.endsWith('/')) {
  history.replaceState(history.state, '', location.pathname.replace(/\/+$/, '') + location.search + location.hash)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={base}>
      <SmoothScroll>
        <App />
      </SmoothScroll>
    </BrowserRouter>
  </StrictMode>,
)
