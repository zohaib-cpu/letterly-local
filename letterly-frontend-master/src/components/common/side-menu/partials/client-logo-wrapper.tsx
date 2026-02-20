'use client'

import { useScope } from '@/hooks/useScope'
import Link from 'next/link'
import LogoLetterly from 'assets/logo-letterly.svg'
import Image from 'next/image'

interface ClientLogoWrapperProps {
  imageUrl?: string
}

export const ClientLogoWrapper = ({ imageUrl }: ClientLogoWrapperProps) => {
  const { currentScope } = useScope()

  return (
    <Link href={currentScope} title="Letterly">
      {imageUrl ? (
        <Image src={imageUrl} alt="Organization Logo" width={160} height={40} />
      ) : (
        <LogoLetterly />
      )}
    </Link>
  )
}
