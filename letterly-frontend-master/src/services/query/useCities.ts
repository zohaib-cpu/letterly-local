import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { CitiesModel } from '@/services/models/CitiesModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useCities: ApiQueryHook<typeof QUERY_KEY.CITIES, CitiesModel> = (
  queryParams,
  options = {}
) => {
  const [countryId, stateProvinceID, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.CITIES, ...queryParams],
    queryFn: async (context) => {
      return api.getCities(countryId, stateProvinceID, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new CitiesModel(data),
    ...options
  })
}
