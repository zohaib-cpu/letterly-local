import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { PostalCodesModel } from '@/services/models/PostalCodesModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const usePostalCodes: ApiQueryHook<typeof QUERY_KEY.POSTAL_CODES, PostalCodesModel> = (
  queryParams,
  options = {}
) => {
  const [countryId, stateProvinceID, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.POSTAL_CODES, ...queryParams],
    queryFn: async (context) => {
      return api.getPostalCodes(countryId, stateProvinceID, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new PostalCodesModel(data),
    ...options
  })
}
