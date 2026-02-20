'use client'

import React from 'react'
import { Button } from '../../../../ui/button'
import Link from 'next/link'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { Routes } from '../../../../../data/routes'

export const BackToLoginButton = () => {
  const { organization } = useOrganization()
  const loginPath = `/${organization}${Routes.LOGIN}`

  return (
    <div className="mt-6 text-center">
      <Button variant="link" className="p-0">
        <Link href={loginPath}>Back to Login</Link>
      </Button>
    </div>
  )
}
