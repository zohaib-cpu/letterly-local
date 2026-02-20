import { letterlyHosts } from '../consts'

export const isLetterlyHost = (url: string | undefined): boolean => {
  if (!url) return false

  try {
    const host = new URL(url).hostname
    return letterlyHosts.includes(host)
  } catch {
    return false
  }
}
