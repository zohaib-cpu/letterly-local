'use client'

import { useEffect } from 'react'

export const useGoogleTagManagerCleanup = () => {
  useEffect(() => {
    const cleanupGTM = () => {
      const gtmScript = document.getElementById('google-tag-manager')
      if (gtmScript) {
        gtmScript.remove()
      }

      const allScripts = document.querySelectorAll('script[src*="googletagmanager.com"]')
      allScripts.forEach((script) => script.remove())

      const noscriptIframes = document.querySelectorAll(
        'iframe[src*="googletagmanager.com/ns.html"]'
      )
      noscriptIframes.forEach((iframe) => iframe.parentNode?.removeChild(iframe))

      if (typeof window !== 'undefined') {
        if (window.dataLayer) {
          window.dataLayer = []
        }

        if (window.gtag) {
          window.gtag = undefined
        }

        if (window.google_tag_manager) {
          window.google_tag_manager = undefined
        }
      }
    }

    cleanupGTM()

    const timeoutId = setTimeout(cleanupGTM, 1000)

    return () => clearTimeout(timeoutId)
  }, [])
}
