import type { JSX } from 'react'

interface SocialButtonProps {
  socialLink: string
  socialTitle: string
  socialIcon: JSX.Element
  socialUsername: string
}

function SocialButton({
  socialLink,
  socialTitle,
  socialIcon,
  socialUsername,
}: SocialButtonProps) {
  return (
    <a
      href={socialLink}
      aria-label={socialTitle}
      title={socialTitle}
      target="_blank"
      rel="noreferrer"
    >
      {socialIcon} <span className="username">{socialUsername}</span>
    </a>
  )
}

export default SocialButton
