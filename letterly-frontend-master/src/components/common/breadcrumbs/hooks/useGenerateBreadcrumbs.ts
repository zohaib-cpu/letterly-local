import { COMMON_LABELS } from 'data/labels'
import { API_USER_TYPE } from 'data/user-type'
import { useParams, usePathname } from 'next/navigation'

interface BreadcrumbItem {
  href: string
  label: string
  isVisible: boolean
}

/**
 * Custom hook for generating breadcrumb navigation based on the current route.
 * Handles special cases like user dashboards, student names, and organization filtering.
 */
export const useGenerateBreadcrumbs = (): BreadcrumbItem[] => {
  const pathname = usePathname()
  const params = useParams()

  const organizationSlug = params?.organization as string

  const pathSegments = pathname?.split('/').filter(Boolean) || []

  return pathSegments.map((segment, index) => ({
    href: constructBreadcrumbHref(pathSegments, index),
    label: formatBreadcrumbLabel(segment),
    isVisible: shouldShowBreadcrumb(segment, index, organizationSlug)
  }))
}

/**
 * Constructs the href for a breadcrumb item by joining path segments up to the target index.
 */
const constructBreadcrumbHref = (pathSegments: string[], targetIndex: number): string => {
  return `/${pathSegments.slice(0, targetIndex + 1).join('/')}`
}

/**
 * Formats a path segment into a human-readable breadcrumb label.
 * Handles special cases like user dashboards and student identifiers.
 */
const formatBreadcrumbLabel = (pathSegment: string): string => {
  // Check if segment represents a user type dashboard
  if (isUserTypeDashboard(pathSegment)) {
    return COMMON_LABELS.DASHBOARD
  }

  // Handle student identifiers (format: firstName.lastName)
  if (isStudentIdentifier(pathSegment)) {
    const firstName = pathSegment.split('.')[0]
    return formatDisplayName(firstName)
  }

  // Handle hyphenated names or multi-word segments
  if (containsHyphens(pathSegment)) {
    return formatDisplayName(pathSegment)
  }

  // Default formatting for single words
  return capitalizeFirstLetter(pathSegment)
}

/**
 * Formats a name string by converting hyphens to spaces and capitalizing each word.
 */
const formatDisplayName = (rawName: string): string => {
  return rawName.split('-').map(capitalizeFirstLetter).join(' ')
}

/**
 * Capitalizes the first letter of a word while preserving the rest.
 */
const capitalizeFirstLetter = (word: string): string => {
  if (!word) return word
  return word.charAt(0).toUpperCase() + word.slice(1)
}

/**
 * Determines if a breadcrumb should be visible in the navigation.
 * Hides organization slug when it's the first segment to avoid redundancy.
 */
const shouldShowBreadcrumb = (
  pathSegment: string,
  segmentIndex: number,
  organizationSlug: string
): boolean => {
  const isOrganizationRoot = segmentIndex === 0 && pathSegment === organizationSlug
  return !isOrganizationRoot
}

// Helper predicates for better readability
const isUserTypeDashboard = (segment: string): boolean => {
  return segment.toUpperCase() in API_USER_TYPE
}

const isStudentIdentifier = (segment: string): boolean => {
  return segment.includes('.')
}

const containsHyphens = (segment: string): boolean => {
  return segment.includes('-')
}
