import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'

interface SubscriptionStatusResponse {
  hasSubscription: boolean
}

export const useSubscriptionStatus: ApiQueryHook<
  typeof QUERY_KEY.SUBSCRIPTION_STATUS,
  SubscriptionStatusResponse
> = (queryParams, options = {}) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.SUBSCRIPTION_STATUS, ...queryParams],
    queryFn: async (context) => {
      const response = await api.getSubscriptionStatus(organization, {
        ...params,
        signal: context.signal
      })
      // Axios returns { data: {...} }, so extract the data property
      return (response.data || response) as SubscriptionStatusResponse
    },
    ...options
  })
}
