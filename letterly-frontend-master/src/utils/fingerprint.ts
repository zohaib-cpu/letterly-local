let visitorId: string | null = null

export async function getBrowserFingerprint(): Promise<string> {
  if (visitorId) return visitorId

  // Only run in browser environment
  if (typeof window === 'undefined') {
    return Math.random().toString(36).substring(2, 15)
  }

  try {
    // Dynamic import to prevent server-side bundling
    const FingerprintJS = await import('@fingerprintjs/fingerprintjs')
    // Handle both default and named exports
    const lib = FingerprintJS.default || FingerprintJS
    const fp = await lib.load()
    const result = await fp.get()
    visitorId = result.visitorId
    return visitorId
  } catch (error) {
    console.error('Error getting fingerprint:', error)
    return Math.random().toString(36).substring(2, 15)
  }
}
