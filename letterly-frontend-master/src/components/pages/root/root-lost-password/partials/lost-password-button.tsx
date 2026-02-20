'use client'

import { Button } from '../../../../ui/button'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { useRouter } from 'next/navigation'
import { Routes } from '../../../../../data/routes'

export const LostPasswordButton = () => {
  const router = useRouter()
  const { organization } = useOrganization()

  const handleRedirect = () => {
    router.push(`/${organization}${Routes.LOST_PASSWORD}`)
  }

  return (
    <Button variant="link" className="w-full" onClick={handleRedirect}>
      Lost your password?
    </Button>
  )
}
