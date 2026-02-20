import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { UserBillingModel } from '../models/UserBillingModel'

export const useUserBilling: ApiQueryHook<typeof QUERY_KEY.USER_BILLING, UserBillingModel> = (
  queryParams,
  options = {}
) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.USER_BILLING, ...queryParams],
    queryFn: async (context) => {
      return api.getUserBilling(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new UserBillingModel(data),
    ...options
  })
}
