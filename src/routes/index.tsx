import { createFileRoute } from '@tanstack/react-router'
import SocialButton from '@/components/social/social-button'
import { Dribbble, Github, Linkedin } from 'lucide-react'
import BehanceIcon from '@/components/social/behance-icon'
import BlueskyIcon from '@/components/social/bluesky-icon'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <div className="site-container">
      <main>
        <div className="name">
          <div className="title">Andy Dakin</div>
          <div className="subtitle">Senior Developer & UI/UX Designer</div>
        </div>
      </main>
      <nav>
        <div className="social">
          <SocialButton
            socialLink="https://dribbble.com/andydakin"
            socialTitle="Dribbble Link - andydakin"
            socialIcon={<Dribbble />}
            socialUsername="andydakin"
          />
          <SocialButton
            socialLink="https://www.behance.net/dakin"
            socialTitle="Behance Link - dakin"
            socialIcon={<BehanceIcon />}
            socialUsername="dakin"
          />
          <SocialButton
            socialLink="https://github.com/dakin"
            socialTitle="Github Link - dakin"
            socialIcon={<Github />}
            socialUsername="dakin"
          />
          <SocialButton
            socialLink="https://www.linkedin.com/in/andrewdakin"
            socialTitle="LinkedIn Link - andrewdakin"
            socialIcon={<Linkedin />}
            socialUsername="andrewdakin"
          />
          <SocialButton
            socialLink="https://bsky.app/profile/andydakin.bsky.social"
            socialTitle="Bluesky Link - @andydakin.bsky.social"
            socialIcon={<BlueskyIcon />}
            socialUsername="@andydakin.bsky.social"
          />
        </div>
      </nav>
    </div>
  )
}
