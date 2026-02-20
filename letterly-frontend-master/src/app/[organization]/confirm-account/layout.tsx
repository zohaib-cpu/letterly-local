import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Confirm account',
  description: 'Confirm account'
}

export default function SignUpLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="bg-gradient-main min-h-screen flex items-center justify-center">{children}</div>
  )
}
