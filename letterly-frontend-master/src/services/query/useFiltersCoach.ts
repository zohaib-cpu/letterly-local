import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { FiltersCoachModel } from '../models/FiltersCoachModel'

export const useFiltersCoach: ApiQueryHook<typeof QUERY_KEY.FILTERS_COACH, FiltersCoachModel> = (
  queryParams,
  options = {}
) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.FILTERS_COACH, ...queryParams],
    queryFn: async (context) => {
      return api.getCoachFilters(organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new FiltersCoachModel(data),
    ...options
  })
}
