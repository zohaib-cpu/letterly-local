import { useQuery } from '@tanstack/react-query'
import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminGlobalAssignmentsModel } from '../models/AdminGlobalAssignmentsModel'

export const useAdminCoachGlobalAssignments: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_COACH_GLOBAL_ASSIGNMENTS,
  AdminGlobalAssignmentsModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_COACH_GLOBAL_ASSIGNMENTS, ...queryParams],
    queryFn: async (context) => {
      // Use the coach view endpoint that includes student data
      return api.getGlobalAdminCoachViewAssignments(organization, query as any, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminGlobalAssignmentsModel(data),
    ...options
  })
}
