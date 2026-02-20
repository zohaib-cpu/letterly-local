import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminSpecificStudent } from '@/services/models/AdminSpecificStudent'

export const useAdminSpecificStudent: ApiQueryHook<
  typeof QUERY_KEY.SPECIFIC_STUDENT,
  AdminSpecificStudent
> = (queryParams, options = {}) => {
  const [id, organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.SPECIFIC_STUDENT, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminSpecificStudent(id, organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminSpecificStudent(data),
    ...options
  })
}
