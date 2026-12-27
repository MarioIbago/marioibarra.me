import { useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useSite } from '../store'

const key = 'marioibarra.theme'
function applyTheme(dark: boolean) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', dark ? '#0e1016' : '#ffffff')
}

export function ThemeToggle() {
  const { t } = useSite()
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    function sync() {
      let theme: string | null = null
      try {
        theme = localStorage.getItem(key)
      } catch {}
      applyTheme(theme ? theme === 'dark' : media.matches)
    }
    media.addEventListener('change', sync)
    window.addEventListener('storage', sync)
    return () => {
      media.removeEventListener('change', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  function toggle() {
    applyTheme(document.documentElement.dataset.theme !== 'dark')
    try {
      localStorage.setItem(key, document.documentElement.dataset.theme!)
    } catch {}
  }
  return (
    <button
      type="button"
      className="themeSwitch"
      onClick={toggle}
      title={t('Cambiar tema', 'Change theme')}
    >
      <span className="switchDark">
        <Moon aria-hidden="true" />
        <span>{t('Activar modo oscuro', 'Switch to dark mode')}</span>
      </span>
      <span className="switchLight">
        <Sun aria-hidden="true" />
        <span>{t('Activar modo claro', 'Switch to light mode')}</span>
      </span>
    </button>
  )
}
