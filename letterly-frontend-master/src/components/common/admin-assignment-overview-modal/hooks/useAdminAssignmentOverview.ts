'use client'

import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { useOrganization } from '@/hooks/useOrganization'
import { useIsAdmin } from '@/hooks/useIsAdmin'
import type { AdminOverviewData } from '../types'

// Use the shared interface directly
type AdminAssignmentOverviewData = AdminOverviewData

export const useAdminAssignmentOverview = (assignmentId: string, studentId?: string | number) => {
  const { organization } = useOrganization()
  const isAdmin = useIsAdmin()

  return useQuery<AdminAssignmentOverviewData>({
    queryKey: ['admin-assignment-overview', assignmentId, studentId, organization],
    queryFn: async () => {
      if (!organization) {
        throw new Error('Organization is required')
      }

      const params = new URLSearchParams()
      if (studentId) {
        params.append('studentId', String(studentId))
      }

      const url = `/api/${organization}/assignments/admin/${assignmentId}/overview${
        params.toString() ? `?${params.toString()}` : ''
      }`

      const response = await axios.get<AdminAssignmentOverviewData>(url)
      return response.data
    },
    enabled: !!assignmentId && !!organization && isAdmin,
    retry: 2,
    staleTime: 30000, // 30 seconds
    refetchOnWindowFocus: false
  })
}
