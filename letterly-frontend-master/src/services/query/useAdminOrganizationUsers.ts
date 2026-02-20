import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminOrganizationUsersModel } from '@/services/models/AdminOrganizationUsersModel'

export const useAdminOrganizationUsers: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_ORGANIZATION_USERS,
  AdminOrganizationUsersModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_ORGANIZATION_USERS, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminOrganizationUsers(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminOrganizationUsersModel(data),
    ...options
  })
}
