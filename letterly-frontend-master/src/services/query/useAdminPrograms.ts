import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminProgramsModel } from '../models/AdminProgramsModel'

export const useAdminPrograms: ApiQueryHook<typeof QUERY_KEY.ADMIN_PROGRAMS, AdminProgramsModel> = (
  queryParams,
  options = {}
) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_PROGRAMS, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminPrograms(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminProgramsModel(data),
    ...options
  })
}
