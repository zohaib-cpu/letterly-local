'use client'

import React from 'react'
import { UrlWidget } from '@/components/common/viral-loops/url-widget'
import { SharingOptionsWidget } from '@/components/common/viral-loops/sharing-options-widget'
import { useViralLoops } from '@/components/common/viral-loops/useViralLoops'

export const FormInviteBanner: React.FC = () => {
  const { isLoggedIn, viralLoopsReferrer } = useViralLoops()

  if (viralLoopsReferrer === null || !isLoggedIn) {
    return
  }

  return (
    <div className="mt-4 px-2.5">
      <p className="text-center text-sm mb-2.5 font-bold">Invite Your Friends!</p>
      <p className="text-xs text-center mb-2">Copy link</p>
      <UrlWidget popup={false} />
      <SharingOptionsWidget popup={false} />
    </div>
  )
}
