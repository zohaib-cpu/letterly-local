'use client'

import Link from 'next/link'
import React from 'react'
import LogoLetterly from 'assets/logo-letterly.svg'
import { useRedirectLinkLogo } from './hooks/useRedirectLogo'

export const SiteLogo: React.FC<{ href?: string }> = (props) => {
  const { href } = props
  const redirectLink = useRedirectLinkLogo()

  return (
    <Link href={href ? href : redirectLink}>
      <LogoLetterly />
    </Link>
  )
}
