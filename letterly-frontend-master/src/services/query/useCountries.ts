import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { CountriesModel } from '@/services/models/CountriesModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useCountries: ApiQueryHook<typeof QUERY_KEY.COUNTRIES, CountriesModel> = () => {
  return useQuery({
    queryKey: [QUERY_KEY.COUNTRIES],
    queryFn: async () => {
      return api.getCountries()
    },
    select: (data) => new CountriesModel(data)
  })
}
