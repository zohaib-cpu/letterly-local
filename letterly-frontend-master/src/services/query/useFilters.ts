import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { FiltersModel } from '@/services/models/FiltersModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useFilters: ApiQueryHook<typeof QUERY_KEY.FILTERS, FiltersModel> = (
  queryParams,
  options = {}
) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.FILTERS, ...queryParams],
    queryFn: async (context) => {
      return api.getFilters(organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new FiltersModel(data),
    ...options
  })
}
