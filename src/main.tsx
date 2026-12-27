import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
const url = new URL(window.location.href)
const target = document.getElementById('root')!
const app = <App url={url} production={document.documentElement.dataset.mode === 'live'} />
if (target.hasChildNodes() && !url.search) hydrateRoot(target, app)
else createRoot(target).render(app)
