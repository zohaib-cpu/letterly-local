import { useCallback, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useOrganization } from '@/hooks/useOrganization'
import { QUERY_KEY } from '@/data/tanstack-key'

export interface SmartRefreshOptions {
  /** Include calendar-related queries */
  includeCalendar?: boolean
  /** Include dashboard/statistics queries */
  includeDashboard?: boolean
  /** Include menu/navigation queries */
  includeMenu?: boolean
  /** Include insights queries */
  includeInsights?: boolean
  /** Minimum time between refreshes in milliseconds */
  rateLimitMs?: number
}

export type RefreshContext = 'student' | 'coach' | 'admin'

/**
 * Smart refresh hook that provides optimized query invalidation for assignment-related data
 *
 * Features:
 * - Rate limiting to prevent spam clicks
 * - Context-aware invalidation (student vs coach vs admin)
 * - Selective query invalidation based on what's currently visible
 * - Comprehensive related query refresh
 *
 * @param context - The user context (student, coach, admin)
 * @param defaultOptions - Default options for refresh behavior
 */
export const useSmartRefresh = (
  context: RefreshContext,
  defaultOptions: SmartRefreshOptions = {}
) => {
  const queryClient = useQueryClient()
  const { organization } = useOrganization()
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [lastRefresh, setLastRefresh] = useState<number>(0)

  const {
    includeCalendar = true,
    includeDashboard = false,
    includeMenu = true,
    includeInsights = false,
    rateLimitMs = 2000
  } = defaultOptions

  const refreshAssignments = useCallback(
    async (options?: SmartRefreshOptions) => {
      // Merge options with defaults
      const opts = {
        includeCalendar,
        includeDashboard,
        includeMenu,
        includeInsights,
        rateLimitMs,
        ...options
      }

      // Rate limiting check
      const now = Date.now()
      if (isRefreshing || now - lastRefresh < opts.rateLimitMs) {
        return
      }

      setLastRefresh(now)
      setIsRefreshing(true)

      try {
        const invalidations: Promise<void>[] = []

        if (context === 'student') {
          // Core student assignment queries
          invalidations.push(
            queryClient.invalidateQueries({
              queryKey: [QUERY_KEY.STUDENT_GLOBAL_ASSIGNMENTS, organization]
            })
          )

          if (opts.includeCalendar) {
            invalidations.push(
              queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.STUDENT_GLOBAL_ASSIGNMENTS_GROUP_DAILY, organization]
              }),
              queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.STUDENT_CALENDAR, organization]
              })
            )
          }

          if (opts.includeMenu) {
            invalidations.push(
              queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.STUDENT_ASSIGNMENTS_MENU, organization]
              })
            )
          }

          if (opts.includeDashboard) {
            invalidations.push(
              queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.STUDENT_DASHBOARD, organization]
              })
            )
          }

          if (opts.includeInsights) {
            invalidations.push(
              queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.STUDENT_INSIGHTS_STATISTICS, organization]
              }),
              queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.STUDENT_INSIGHTS_MATRIX, organization]
              }),
              queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.STUDENT_INSIGHTS_RUBRICS, organization]
              })
            )
          }
        } else if (context === 'coach') {
          // Core coach assignment queries
          invalidations.push(
            queryClient.invalidateQueries({
              queryKey: [QUERY_KEY.COACH_GLOBAL_ASSIGNMENTS, organization]
            })
          )

          if (opts.includeCalendar) {
            invalidations.push(
              queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.COACH_GLOBAL_ASSIGNMENTS_GROUP_DAILY, organization]
              })
            )
          }

          if (opts.includeInsights) {
            invalidations.push(
              queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.COACH_INSIGHTS_STATISTICS, organization]
              }),
              queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.COACH_INSIGHTS_MATRIX, organization]
              }),
              queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.COACH_INSIGHTS_RUBRICS, organization]
              })
            )
          }
        } else if (context === 'admin') {
          // Admin assignment queries
          invalidations.push(
            queryClient.invalidateQueries({
              queryKey: [QUERY_KEY.ADMIN_GLOBAL_ASSIGNMENTS, organization]
            }),
            queryClient.invalidateQueries({
              queryKey: [QUERY_KEY.ADMIN_COACH_GLOBAL_ASSIGNMENTS, organization]
            })
          )

          if (opts.includeDashboard) {
            invalidations.push(
              queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.ADMIN_DASHBOARD, organization]
              })
            )
          }
        }

        // Execute all invalidations in parallel
        await Promise.all(invalidations)
      } finally {
        setIsRefreshing(false)
      }
    },
    [
      queryClient,
      organization,
      context,
      isRefreshing,
      lastRefresh,
      includeCalendar,
      includeDashboard,
      includeMenu,
      includeInsights,
      rateLimitMs
    ]
  )

  return {
    refreshAssignments,
    isRefreshing,
    lastRefresh
  }
}

/**
 * Convenience hooks for specific contexts
 */
export const useStudentRefresh = (options?: SmartRefreshOptions) =>
  useSmartRefresh('student', options)

export const useCoachRefresh = (options?: SmartRefreshOptions) => useSmartRefresh('coach', options)

export const useAdminRefresh = (options?: SmartRefreshOptions) => useSmartRefresh('admin', options)
