import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import appCss from '@/styles.css?url'
import Dither from '@/components/animated-ui/dither'
import { useThemeStore } from '@/store/theme'
import { useFontsLoaded } from '@/hooks/use-fonts-loaded'
import { usePrefersDark } from '@/hooks/use-prefers-dark'
import Menu from '@/components/menu'
import { useSiteStore } from '@/store/site'
import { useEffect } from 'react'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Andy Dakin | Senior Software Engineer & UI/UX Designer',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const { theme } = useThemeStore()
  const { isLoaded, setIsLoaded } = useSiteStore()
  const fontsLoaded = useFontsLoaded()
  const prefersDark = usePrefersDark()

  useEffect(() => {
    setIsLoaded(fontsLoaded)
  }, [fontsLoaded, setIsLoaded])

  const resolvedTheme =
    theme === 'auto' ? (prefersDark ? 'dark' : 'light') : theme

  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme={resolvedTheme}
      className={`h-full w-full ${resolvedTheme}`}
    >
      <head>
        <HeadContent />
      </head>
      <body className="font-sans h-full w-full antialiased [overflow-wrap:anywhere] selection:bg-[rgba(79,184,178,0.24)]">
        {!isLoaded ? (
          <div className="text-jumbo text-black dark:text-white font-black uppercase tracking-tighter bg-white dark:bg-black w-full h-full absolute top-0 left-0 z-10 flex items-center justify-center">
            Loading...
          </div>
        ) : null}
        <div
          className={`relative transition-opacity h-full w-full duration-1000 ${fontsLoaded ? 'opacity-100' : 'opacity-0'} z-10`}
        >
          <Menu />
          {children}
        </div>
        <div className="w-full h-full fixed top-0 left-0 z-0 opacity-15">
          <Dither
            waveColor={[1, 1, 1]}
            disableAnimation={false}
            enableMouseInteraction={false}
            mouseRadius={0.5}
            colorNum={4}
            pixelSize={5}
            waveAmplitude={0.2}
            waveFrequency={4}
            waveSpeed={0.01}
          />
        </div>
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
