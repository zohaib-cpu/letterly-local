import { signOut } from 'next-auth/react'
import { Routes } from '@/data/routes'

export const handleAuthError = async (organization?: string) => {
  await signOut({
    redirect: true,
    callbackUrl: `/${organization || ''}${Routes.LOGIN}`
  })
}
