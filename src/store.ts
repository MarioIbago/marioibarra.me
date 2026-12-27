import { createContext, useContext } from 'react'
import { copy, portfolio, posts, type Translate, type Project, type Post } from './content'
export type Panel = Project | Post | 'contact' | 'designs' | null
interface Shared {
  t: Translate
  c: ReturnType<typeof copy>
  lang: string
  changeLang: () => void
  v: number
  work: ReturnType<typeof portfolio>
  blog: ReturnType<typeof posts>
  show: (panel: Panel) => void
  select: (v: number) => void
  fav: number[]
  like: (id: number) => void
}
export const Context = createContext<Shared>(null!)
export const useSite = () => useContext(Context)
