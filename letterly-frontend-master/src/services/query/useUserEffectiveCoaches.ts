import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { UserEffectiveCoachesModel } from '../models/UserEffectiveCoachesModel'

export const useUserEffectiveCoaches: ApiQueryHook<
  typeof QUERY_KEY.USER_EFFECTIVE_COACHES,
  UserEffectiveCoachesModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.USER_EFFECTIVE_COACHES, ...queryParams],
    queryFn: async (context) => {
      return api.getUserEffectiveCoaches(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new UserEffectiveCoachesModel(data),
    ...options
  })
}
