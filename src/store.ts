import { createContext, useContext } from 'react'
import { copy, portfolio, posts, type Translate, type Project, type Post } from './content'
export type Panel = 'designs' | null
interface Shared {
  t: Translate
  c: ReturnType<typeof copy>
  lang: string
  changeLang: () => void
  v: number
  journal: boolean
  page: string
  href: (target: string) => string
  work: ReturnType<typeof portfolio>
  blog: ReturnType<typeof posts>
  show: (panel: Panel) => void
  select: (v: number, blog?: boolean) => void
  fav: number[]
  like: (id: number) => void
}
export const Context = createContext<Shared>(null!)
export const useSite = () => useContext(Context)
