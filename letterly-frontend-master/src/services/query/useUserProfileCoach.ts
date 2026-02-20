import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { UserProfileCoachModel } from 'services/models/UserProfileCoachModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useUserProfileCoach: ApiQueryHook<
  typeof QUERY_KEY.USER_PROFILE_COACH,
  UserProfileCoachModel
> = (queryParams, options = {}) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.USER_PROFILE_COACH, ...queryParams],
    queryFn: async (context) => {
      return api.getUserProfileCoach(organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new UserProfileCoachModel(data),
    ...options
  })
}
