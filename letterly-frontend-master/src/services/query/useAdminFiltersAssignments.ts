import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminFiltersAssignmentsModel } from '@/services/models/AdminFiltersAssignmentsModel'

export const useAdminFiltersAssignments: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_FILTERS_ASSIGNMENTS,
  AdminFiltersAssignmentsModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_FILTERS_ASSIGNMENTS, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminFiltersAssignments(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminFiltersAssignmentsModel(data),
    ...options
  })
}
