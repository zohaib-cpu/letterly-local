import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminCoachesModel } from '@/services/models/AdminCoachesModel'

export const useAdminCoaches: ApiQueryHook<typeof QUERY_KEY.GET_COACHES, AdminCoachesModel> = (
  queryParams,
  options = {}
) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.GET_COACHES, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminCoaches(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminCoachesModel(data),
    ...options
  })
}
