import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminOrganizationClassTopicsModel } from '@/services/models/AdminOrganizationClassTopicsModel'

export const useAdminOrganizationClassTopics: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_ORGANIZATION_CLASS_TOPICS,
  AdminOrganizationClassTopicsModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_ORGANIZATION_CLASS_TOPICS, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminOrganizationClassTopics(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminOrganizationClassTopicsModel(data),
    ...options
  })
}
