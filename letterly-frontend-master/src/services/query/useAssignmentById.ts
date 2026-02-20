import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { QUERY_KEY } from '../../data/tanstack-key'
import { StudentAssignmentByIdModel } from '../models/StudentAssignmentByIdModel'
import { AdminAssignmentByIdModel } from '../models/AdminAssignmentByIdModel'
import { useScope } from '../../hooks/useScope'

/**
 * Conditional hook that uses admin or student assignment endpoint based on user scope
 * - Admin users: uses admin assignment endpoint (no authorization restrictions)
 * - Student users: uses student assignment endpoint (requires class enrollment)
 */
export const useAssignmentById = (queryParams: [string, string, any?], options: any = {}) => {
  const [id, organization, params] = queryParams
  const { isAdminScope, isLetterlyAdministratorScope, isSuperAdministratorScope } = useScope()

  // Determine if user is admin (should use admin endpoint)
  const isAdmin = isAdminScope || isLetterlyAdministratorScope || isSuperAdministratorScope

  return useQuery({
    queryKey: [
      isAdmin ? QUERY_KEY.ADMIN_ASSIGNMENT_BY_ID : QUERY_KEY.STUDENT_ASSIGNMENT_BY_ID,
      ...queryParams,
      { scope: isAdmin ? 'admin' : 'student' }
    ],
    queryFn: async (context) => {
      if (isAdmin) {
        return api.getAdminAssignmentById(parseInt(id), organization, {
          ...params,
          signal: context.signal
        })
      } else {
        return api.getStudentAssignmentById(id, organization, {
          ...params,
          signal: context.signal
        })
      }
    },
    // Cast to any to avoid union type friction between admin and student endpoints
    select: (data: any) => {
      return isAdmin ? new AdminAssignmentByIdModel(data) : new StudentAssignmentByIdModel(data)
    },
    ...options
  })
}
