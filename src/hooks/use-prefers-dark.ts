import { useSyncExternalStore } from 'react'

const themeQuery = '(prefers-color-scheme: dark)'

function themeSubscribe(callback: () => void) {
  const listener = window.matchMedia(themeQuery)
  listener.addEventListener('change', callback)
  return () => listener.removeEventListener('change', callback)
}

function getThemeSnapshot() {
  return window.matchMedia(themeQuery).matches
}

export function usePrefersDark(ssrCallback?: () => boolean) {
  return useSyncExternalStore(
    themeSubscribe,
    getThemeSnapshot,
    ssrCallback ?? (() => false),
  )
}
