import { useThemeStore } from '@/store/theme'
import { usePrefersDark } from '@/hooks/use-prefers-dark'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore()
  const prefersDark = usePrefersDark()

  const label =
    theme === 'auto'
      ? 'Current theme is: auto (system). Click to change theme to light.'
      : `Current theme is: ${theme}. Click to change theme.`

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--sea-ink)] shadow-[0_8px_22px_rgba(30,90,72,0.08)] transition hover:-translate-y-0.5"
    >
      {theme === 'auto' ? 'Auto' : theme === 'dark' ? 'Dark' : 'Light'}{' '}
      {prefersDark ? 'prefers dark' : 'prefers light'}
    </button>
  )
}
