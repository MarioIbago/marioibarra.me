import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { destination } from './language'
const url = new URL(window.location.href)
const redirect = destination(url, navigator.languages?.[0] || navigator.language || 'es')
if (redirect) location.replace(redirect)
else {
  const target = document.getElementById('root')!
  const app = <App url={new URL(location.href)} />
  if (target.hasChildNodes() && !url.search) hydrateRoot(target, app)
  else createRoot(target).render(app)
}
