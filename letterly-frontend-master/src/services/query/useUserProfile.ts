import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { UserProfileModel } from 'services/models/UserProfileModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useUserProfile: ApiQueryHook<typeof QUERY_KEY.USER_PROFILE, UserProfileModel> = (
  queryParams,
  options = {}
) => {
  const [params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.USER_PROFILE, ...queryParams],
    queryFn: async (context) => {
      return api.getUserProfile({
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new UserProfileModel(data),
    ...options
  })
}
