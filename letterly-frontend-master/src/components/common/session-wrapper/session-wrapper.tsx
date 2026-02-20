'use client'

import { SessionProvider } from 'next-auth/react'
import { ZendeskChat } from '@/components/common/zendesk-chat/zendesk-chat'

interface SessionWrapperProps {
  children: React.ReactNode
}

/**
 * Wrapper component that provides session context and conditionally loads Zendesk
 */
export function SessionWrapper({ children }: SessionWrapperProps) {
  const env = process.env.NEXT_PUBLIC_ENV ?? 'local'
  const showZendesk = env !== 'local'

  return (
    <SessionProvider>
      {showZendesk && <ZendeskChat />}
      {children}
    </SessionProvider>
  )
}
