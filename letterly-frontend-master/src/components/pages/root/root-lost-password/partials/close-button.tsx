'use client'

import React from 'react'
import { Button } from '../../../../ui/button'
import { X } from 'lucide-react'
import Link from 'next/link'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { Routes } from '../../../../../data/routes'

export const CloseButton = () => {
  const { organization } = useOrganization()
  const loginPath = `/${organization}${Routes.LOGIN}`

  return (
    <Button variant="ghost" size="icon" className="absolute top-4 right-4" aria-label="Close">
      <Link href={loginPath}>
        <X size={20} />
      </Link>
    </Button>
  )
}
