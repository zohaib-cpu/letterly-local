import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminGlobalAssignmentsModel } from 'services/models/AdminGlobalAssignmentsModel'

export const useAdminGlobalAssignments: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_GLOBAL_ASSIGNMENTS,
  AdminGlobalAssignmentsModel
> = (queryParams, options = {}) => {
  const [organization, query] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_GLOBAL_ASSIGNMENTS, ...queryParams],
    queryFn: async (context) => {
      return api.getGlobalAdminAssignments(organization, query, {
        signal: context.signal
      })
    },
    select: (data) => new AdminGlobalAssignmentsModel(data),
    ...options
  })
}
