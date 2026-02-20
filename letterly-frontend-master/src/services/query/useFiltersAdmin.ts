import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { FiltersAdminModel } from '../models/FiltersAdminModel'

export const useFiltersAdmin: ApiQueryHook<typeof QUERY_KEY.FILTERS_ADMIN, FiltersAdminModel> = (
  queryParams,
  options = {}
) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.FILTERS_ADMIN, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminFilters(organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new FiltersAdminModel(data),
    ...options
  })
}
