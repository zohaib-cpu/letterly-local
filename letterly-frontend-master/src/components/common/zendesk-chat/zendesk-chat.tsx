'use client'

import Script from 'next/script'
import { useSession } from 'next-auth/react'
import { API_USER_TYPE } from '@/data/user-type'

/**
 * Component to conditionally load Zendesk chat widget
 * Only loads for non-admin users
 */
export function ZendeskChat() {
  // Handle case where useSession returns undefined
  const sessionResult = useSession()

  // If useSession returns undefined, don't render anything
  if (!sessionResult) {
    return null
  }

  const { data: session, status } = sessionResult

  // Don't load anything while session is still loading
  if (status === 'loading') {
    return null
  }

  // Don't load if no session
  if (!session) {
    return null
  }

  const userType = parseInt(session.userType as unknown as string, 10)
  const isAdmin =
    userType === API_USER_TYPE.ADMIN ||
    userType === API_USER_TYPE.SUPER_ADMIN ||
    userType === API_USER_TYPE.LETTERLY_ADMINISTRATOR

  // Don't load Zendesk chat for admin users
  if (isAdmin) {
    return null
  }
  return (
    <Script
      id="ze-snippet"
      src="https://static.zdassets.com/ekr/snippet.js?key=adf931de-278c-4eaa-bddb-9441b00b964e"
      strategy="afterInteractive"
    />
  )
}
