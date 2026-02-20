import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminFiltersLessonsModel } from '@/services/models/AdminFiltersLessonsModel'

export const useAdminFiltersLessons: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_FILTERS_LESSONS,
  AdminFiltersLessonsModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_FILTERS_LESSONS, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminFiltersLessons(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminFiltersLessonsModel(data),
    ...options
  })
}
