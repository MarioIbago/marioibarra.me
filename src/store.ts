import { createContext, useContext } from 'react'
import { copy, portfolio, posts, type Translate } from './content'
interface Shared {
  t: Translate
  c: ReturnType<typeof copy>
  lang: string
  changeLang: () => void
  page: string
  href: (target: string) => string
  work: ReturnType<typeof portfolio>
  blog: ReturnType<typeof posts>
}
export const Context = createContext<Shared>(null!)
export const useSite = () => useContext(Context)
