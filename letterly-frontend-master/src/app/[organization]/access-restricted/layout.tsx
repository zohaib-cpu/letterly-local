import type { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'Access restricted',
  description: 'Access restricted'
}

export default function AccessRestrictedLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="bg-gradient-main min-h-screen flex items-center justify-center">{children}</div>
  )
}
