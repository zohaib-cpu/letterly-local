'use client'

import Link from 'next/link'
import React from 'react'
import { Routes } from '../../../../data/routes'
import { useOrganization } from '../../../../hooks/useOrganization'
import { Button } from '../../../ui/button'
import { Card } from '../../../ui/card'

export const RootAccessRestricted: React.FC = () => {
  const { organization } = useOrganization()

  return (
    <div className="min-h-screen flex items-center justify-center w-full py-6">
      <Card className="w-full max-w-[550px] p-6 text-center">
        <h1>Access denied</h1>
        <h3 className="mx-auto p-3">Please log in to the portal to perform this action</h3>
        <Button>
          <Link href={`/${organization}${Routes.ROOT}`}>Login</Link>
        </Button>
      </Card>
    </div>
  )
}
