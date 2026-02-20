import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { GetAllSubmissionsModel } from '../models/GetAllSubmissionsModel'

export const useGetAllSubmissions: ApiQueryHook<
  typeof QUERY_KEY.ALL_SUBMISSIONS,
  GetAllSubmissionsModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ALL_SUBMISSIONS, ...queryParams],
    queryFn: async (context) => {
      return api.getAllSubmissions(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new GetAllSubmissionsModel(data),
    ...options
  })
}
