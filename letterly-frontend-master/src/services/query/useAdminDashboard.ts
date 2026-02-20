import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminDashboardModel } from '../models/AdminDashboardModel'

export const useAdminDashboard: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_DASHBOARD,
  AdminDashboardModel
> = (queryParams, options = {}) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_DASHBOARD, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminDashboard(organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminDashboardModel(data),
    ...options
  })
}
