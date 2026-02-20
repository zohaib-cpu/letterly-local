'use client'

import { useSession } from 'next-auth/react'
import { API_USER_TYPE } from '@/data/user-type'

/**
 * Hook to check if the current user is an admin (any admin type)
 * Returns true for ADMIN, SUPER_ADMIN, and LETTERLY_ADMINISTRATOR
 * Returns false while session is loading or if user is not an admin
 */
export function useIsAdmin() {
  try {
    // Handle case where useSession returns undefined
    const sessionResult = useSession()

    // If useSession returns undefined, return false
    if (!sessionResult) {
      return false
    }

    const { data: session, status } = sessionResult

    // Return false while loading or if no session
    if (status === 'loading' || !session?.userType) {
      return false
    }

    const userType = parseInt(session.userType as unknown as string, 10)

    return (
      userType === API_USER_TYPE.ADMIN ||
      userType === API_USER_TYPE.SUPER_ADMIN ||
      userType === API_USER_TYPE.LETTERLY_ADMINISTRATOR
    )
  } catch (error) {
    // Log session errors in all environments for admin pages
    console.error('❌ useIsAdmin hook error:', error)
    return false
  }
}
