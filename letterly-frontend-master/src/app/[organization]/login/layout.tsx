import type { Metadata } from 'next'
import React from 'react'
import GoogleTagManager from '@/components/common/google-tag-manager/google-tag-manager'
import GoogleTagManagerNoScript from '@/components/common/google-tag-manager/google-tag-manager-noscript'

export const metadata: Metadata = {
  title: 'Login',
  description: 'Login'
}

export default function LoginLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <GoogleTagManager />
      <div className="bg-gradient-main min-h-screen flex items-center justify-center">
        <GoogleTagManagerNoScript />
        {children}
      </div>
    </>
  )
}
