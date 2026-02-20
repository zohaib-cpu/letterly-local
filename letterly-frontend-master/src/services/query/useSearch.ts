import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { SearchModel } from 'services/models/SearchModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useSearch: ApiQueryHook<typeof QUERY_KEY.SEARCH, SearchModel> = (
  queryParams,
  options = {}
) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.SEARCH, ...queryParams],
    queryFn: async (context) => {
      return api.getSearch(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new SearchModel(data),
    ...options
  })
}
