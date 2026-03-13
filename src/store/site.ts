import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

interface SiteStore {
  isMenuOpen: boolean
  setIsMenuOpen: (isMenuOpen: boolean) => void
  isLoaded: boolean
  setIsLoaded: (isLoaded: boolean) => void
}

export const useSiteStore = create<SiteStore>()(
  persist(
    (set) => ({
      isMenuOpen: false,
      setIsMenuOpen: (isMenuOpen) => set({ isMenuOpen }),
      isLoaded: false,
      setIsLoaded: (isLoaded) => set({ isLoaded }),
    }),
    {
      name: 'SiteStore',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)
