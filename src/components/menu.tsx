import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Link } from '@tanstack/react-router'
import ThemeToggle from '@/components/theme-toggle'

const menuItems = [
  {
    label: '/Home',
    href: '/',
  },
  {
    label: '/Projects',
    href: '/projects',
  },
]

const socialItems = [
  {
    label: 'GitHub',
    username: 'dakin',
    href: 'https://www.github.com/dakin',
  },
  {
    label: 'LinkedIn',
    username: 'andrewdakin',
    href: 'https://www.linkedin.com/in/andrewdakin',
  },
  {
    label: 'Dribbble',
    username: 'andydakin',
    href: 'https://www.dribbble.com/andydakin',
  },
  {
    label: 'Bluesky',
    username: 'andydakin.bsky.social',
    href: 'https://bsky.app/profile/andydakin.bsky.social',
  },
]

function Menu() {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div>
      <Button
        variant="ghost"
        className="text-2xl font-light uppercase tracking-tighter"
        onClick={() => setShowMenu(!showMenu)}
      >
        Menu +
      </Button>
      {showMenu && (
        <div className="absolute flex flex-col justify-between text-white tracking-tighter rounded-jumbo dark:text-black top-10 bottom-10 right-10 w-1/4 bg-black/80 dark:bg-white/80 p-20">
          <div className="flex text-4xl font-black uppercase flex-col gap-4">
            {menuItems.map((item) => (
              <div key={item.href}>
                <Link to={item.href}>{item.label}</Link>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <ThemeToggle />
            <h3>Socials</h3>
            {socialItems.map((item) => (
              <div key={item.href}>
                <Link to={item.href} target="_blank">
                  {item.label} @{item.username}
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Menu
