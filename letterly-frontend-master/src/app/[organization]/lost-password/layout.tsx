import type { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'Lost password',
  description: 'Lost password'
}

export default function LoginLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="bg-gradient-main min-h-screen flex items-center justify-center">{children}</div>
  )
}
