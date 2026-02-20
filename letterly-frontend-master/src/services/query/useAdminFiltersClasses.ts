import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminFiltersClassesModel } from '@/services/models/AdminFiltersClassesModel'

export const useAdminFiltersClasses: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_FILTERS_CLASSES,
  AdminFiltersClassesModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_FILTERS_CLASSES, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminFiltersClasses(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminFiltersClassesModel(data),
    ...options
  })
}
