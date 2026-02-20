import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { StateModel } from '@/services/models/StateModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useGetState: ApiQueryHook<typeof QUERY_KEY.STATE, StateModel> = (
  queryParams,
  options = {}
) => {
  const [countryID, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STATE, ...queryParams],
    queryFn: async (context) => {
      return api.getState(countryID, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new StateModel(data),
    enabled: !!countryID,
    ...options
  })
}
