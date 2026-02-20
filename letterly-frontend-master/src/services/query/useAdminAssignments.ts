import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminAssignmentsModel } from 'services/models/AdminAssignmentsModel'

export const useAdminAssignments: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_ASSIGMENTS,
  AdminAssignmentsModel
> = (queryParams, options = {}) => {
  const [organization, classId, classTopicId, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_ASSIGMENTS, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminAssignments(organization, classId, classTopicId, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminAssignmentsModel(data),
    ...options
  })
}
