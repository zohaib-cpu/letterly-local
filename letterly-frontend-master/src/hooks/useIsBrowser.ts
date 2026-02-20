import { useState, useEffect } from 'react'

type BrowserInfo = {
  isSafari: boolean
  isChrome: boolean
  isFirefox: boolean
  isEdge: boolean
  isMobile: boolean
  isServer: boolean
}

export const useIsBrowser = (): BrowserInfo => {
  const [browserInfo, setBrowserInfo] = useState<BrowserInfo>({
    isSafari: false,
    isChrome: false,
    isFirefox: false,
    isEdge: false,
    isMobile: false,
    isServer: true
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userAgent = navigator.userAgent.toLowerCase()

      const isSafari =
        /safari/.test(userAgent) &&
        !/chrome|chromium|crios/.test(userAgent) &&
        !/android/.test(userAgent)

      const isEdge = /edg([ea]|ios)/.test(userAgent)

      const isChrome = /chrome|chromium|crios/.test(userAgent) && !isEdge

      const isFirefox = /firefox|fxios/.test(userAgent)

      const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(
        userAgent
      )

      setBrowserInfo({
        isSafari,
        isChrome,
        isFirefox,
        isEdge,
        isMobile,
        isServer: false
      })
    }
  }, [])

  return browserInfo
}
