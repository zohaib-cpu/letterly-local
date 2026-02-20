import { letterlyOrganizations } from '../consts'

export const isLetterlyOrganization = (org: string): boolean => {
  if (!org) return false

  try {
    return letterlyOrganizations.includes(org)
  } catch {
    return false
  }
}
