import React, { Suspense } from 'react'
import { Toast } from 'components/common/toast/toast'
import QueryProvider from 'context/query-provider'
import { ToastsProvider } from 'context/toast-provider'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { Metadata } from 'next'

// eslint-disable-next-line import/order
// eslint-disable-next-line import/order

import 'styles/globals.css'

import { FiltersProvider } from '../context/filters/filters-provider'
import { work_sans } from 'styles/fonts'
import { CookieBar } from '@/components/common/cookie-bar/cookie-bar'
import { SessionWrapper } from '@/components/common/session-wrapper/session-wrapper'

export const metadata: Metadata = {
  title: 'Letterly',
  description: 'Letterly.io app'
}

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={work_sans.className}>
      <body className="bg-body" suppressHydrationWarning={true}>
        <SessionWrapper>
          <QueryProvider>
            <Suspense>
              <FiltersProvider>
                <ToastsProvider>
                  <TooltipProvider>
                    <Toast /> {children}
                  </TooltipProvider>
                </ToastsProvider>
              </FiltersProvider>
            </Suspense>
          </QueryProvider>
          <CookieBar />
        </SessionWrapper>
      </body>
    </html>
  )
}
