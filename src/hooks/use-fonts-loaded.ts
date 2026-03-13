import { useEffect, useState } from 'react'

export function useFontsLoaded() {
  const [fontsLoaded, setFontsLoaded] = useState(false)

  useEffect(() => {
    document.fonts.ready.then(() => {
      const timer = setTimeout(() => {
        setFontsLoaded(true)
      }, 1000)
      return () => clearTimeout(timer)
    })
  }, [])

  return fontsLoaded
}
