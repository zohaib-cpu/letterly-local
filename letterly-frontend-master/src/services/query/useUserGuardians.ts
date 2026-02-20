import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { UserGuardiansModel } from '../models/UserGuardiansModel'

export const useUserGuardians: ApiQueryHook<typeof QUERY_KEY.USER_GUARDIANS, UserGuardiansModel> = (
  queryParams,
  options = {}
) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.USER_GUARDIANS, ...queryParams],
    queryFn: async (context) => {
      return api.getUserGuardians(organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new UserGuardiansModel(data),
    ...options
  })
}
