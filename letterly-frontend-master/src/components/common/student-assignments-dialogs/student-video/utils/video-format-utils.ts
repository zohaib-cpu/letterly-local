/**
 * Utility functions for video format detection and browser compatibility
 */

/**
 * Detects the best MIME type for video recording based on browser support
 * Safari prefers video/mp4, while Chrome/Firefox prefer video/webm
 * Note: Safari's MediaRecorder may still record in WebM, but we try to use the best option
 */
export function getSupportedVideoMimeType(): string {
  // Check if we're in Safari first
  const isSafariBrowser = isSafari()

  // Safari-compatible types first (if Safari)
  if (isSafariBrowser) {
    const safariTypes = [
      'video/mp4;codecs=h264',
      'video/mp4',
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm'
    ]

    for (const type of safariTypes) {
      if (MediaRecorder.isTypeSupported(type)) {
        return type.split(';')[0] // Return just the MIME type without codecs
      }
    }
  }

  // For other browsers, prefer WebM
  const types = [
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm',
    'video/mp4;codecs=h264',
    'video/mp4'
  ]

  for (const type of types) {
    if (MediaRecorder.isTypeSupported(type)) {
      return type.split(';')[0] // Return just the MIME type without codecs
    }
  }

  // Fallback to webm (most browsers support it)
  return 'video/webm'
}

/**
 * Detects if the browser is Safari
 */
export function isSafari(): boolean {
  if (typeof window === 'undefined') return false

  const userAgent = window.navigator.userAgent.toLowerCase()
  return (
    userAgent.includes('safari') && !userAgent.includes('chrome') && !userAgent.includes('chromium')
  )
}

/**
 * Gets the appropriate file extension for the recorded video based on MIME type
 */
export function getVideoExtension(mimeType: string): string {
  if (mimeType.includes('mp4')) return 'mp4'
  if (mimeType.includes('webm')) return 'webm'
  return 'mp4' // Default fallback
}
