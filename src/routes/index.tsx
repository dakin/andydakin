import { createFileRoute } from '@tanstack/react-router'
import SplitText from '@/components/animated-ui/split-text'
import { useSiteStore } from '@/store/site'

export const Route = createFileRoute('/')({ component: App })

function App() {
  const { isLoaded } = useSiteStore()
  const loadDelay = isLoaded ? 0 : 1

  return (
    <main>
      <div className="absolute left-20 bottom-50">
        <h1 className="overflow-hidden">
          <SplitText
            text="Andy Dakin"
            className="text-jumbo font-black uppercase tracking-tighter"
            duration={1}
            delay={50}
            ease="power3.out"
            splitType="chars"
            animationDelay={loadDelay}
            // from={{ opacity: 0, y: 40 }}
            // to={{ opacity: 1, y: 0 }}
            // threshold={0.1}
            // rootMargin="-100px"
            // textAlign="center"
            onLetterAnimationComplete={() => {
              console.log('Animation complete')
            }}
          />
        </h1>
        <h3 className="overflow-hidden">
          <SplitText
            text="Senior Software Engineer & UI/UX Designer"
            className="text-4xl font-semibold uppercase font-outline"
            duration={0.5}
            delay={25}
            ease="power3.out"
            animationDelay={0.2 + loadDelay}
            splitType="chars"
            // from={{ opacity: 0, y: 40 }}
            // to={{ opacity: 1, y: 0 }}
            // threshold={0.5}
            // rootMargin="-100px"
            // textAlign="center"
            onLetterAnimationComplete={() => {
              console.log('Animation complete')
            }}
          />
        </h3>
      </div>
    </main>
  )
}
