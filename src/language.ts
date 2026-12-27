import { pathFor, route } from './routes'

const preferenceKey = 'marioibarra.language'
export function rememberLanguage(language: string) {
  try {
    localStorage.setItem(preferenceKey, language)
  } catch {
    /* Storage is optional. */
  }
}

export function destination(url: URL, browserLanguage: string) {
  const { page, project, post } = route(url)
  const explicit = url.searchParams.get('lang')
  const englishPath = /^\/en(?:\/|$)/.test(url.pathname)
  let preference = ''
  try {
    preference = localStorage.getItem(preferenceKey) || ''
  } catch {}
  const english = explicit
    ? explicit === 'en'
    : englishPath || (preference ? preference === 'en' : /^en(?:-|$)/i.test(browserLanguage))
  if (english === englishPath && !explicit) return null
  const next = new URL(url)
  next.pathname = pathFor(page, english ? 'en' : 'es', project?.id || post?.slug)
  next.searchParams.delete('lang')
  if (explicit === 'es' || explicit === 'en') rememberLanguage(explicit)
  if (next.pathname === url.pathname) {
    history.replaceState(history.state, '', next)
    return null
  }
  return next.href
}
