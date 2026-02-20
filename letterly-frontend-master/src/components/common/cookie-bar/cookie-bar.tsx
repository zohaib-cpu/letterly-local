'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { setCookie, getCookie } from 'cookies-next'

export const CookieBar = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [isProd, setIsProd] = useState(false)

  // Initialize dataLayer with default settings
  useEffect(() => {
    window.dataLayer = window.dataLayer || []
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments)
    }

    // @ts-expect-error Allow - check LA-589
    gtag('consent', 'default', {
      ad_storage: 'granted',
      analytics_storage: 'granted',
      ad_personalization: 'granted',
      ad_user_data: 'granted',
      personalization_storage: 'denied',
      security_storage: 'denied',
      functionality_storage: 'denied',
      wait_for_update: 500
    })
  }, [])

  useEffect(() => {
    const hostname = window.location.hostname
    const isProduction = hostname.includes('letterly.io')
    setIsProd(isProduction)

    const cookieExists = getCookie('status_cookie_banner')

    if (!cookieExists) {
      setIsVisible(true)
    }
  }, [])

  const handleAccept = () => {
    // Update consent when user accepts all cookies
    window.dataLayer = window.dataLayer || []
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments)
    }

    // @ts-expect-error Allow - check LA-589
    gtag('consent', 'update', {
      ad_storage: 'granted',
      analytics_storage: 'granted',
      ad_personalization: 'granted',
      ad_user_data: 'granted',
      personalization_storage: 'granted',
      security_storage: 'granted',
      functionality_storage: 'granted'
    })

    setCookie('status_cookie_banner', 'true', {
      maxAge: 60 * 60 * 24 * 365, // 1 year
      path: '/',
      domain: isProd ? 'letterly.io' : undefined,
      secure: isProd,
      sameSite: 'lax'
    })

    setIsVisible(false)
  }

  const handleEssentialOnly = () => {
    setCookie('status_cookie_banner', 'false', {
      maxAge: 60 * 60 * 24 * 365, // 1 year
      path: '/',
      domain: isProd ? 'letterly.io' : undefined,
      secure: isProd,
      sameSite: 'lax'
    })

    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-12 bg-white shadow-lg border-t">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-gray-950 text-base">
              This website stores cookies on your computer. These cookies are used to collect
              information about how you interact with our website and allow to remember you. To find
              out more, please visit our{' '}
              <Link
                href="https://www.letterly.io/privacy-policy/"
                className="text-primary underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center">
            <Button
              variant="outlined"
              className="md:w-max sm:w-auto order-2 sm:order-2 justify-center"
              onClick={handleEssentialOnly}
            >
              Only essential cookies
            </Button>
            <Button className="w-full sm:w-auto order-1 sm:order-2" onClick={handleAccept}>
              Accept
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
