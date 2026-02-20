import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { TimezonesModel } from '@/services/models/TimezonesModel'

export const useTimezones: ApiQueryHook<typeof QUERY_KEY.TIMEZONES, TimezonesModel> = (
  queryParams,
  options = {}
) => {
  const [query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.TIMEZONES, ...queryParams],
    queryFn: async (context) => {
      return api.getTimezones(query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new TimezonesModel(data),
    ...options
  })
}
