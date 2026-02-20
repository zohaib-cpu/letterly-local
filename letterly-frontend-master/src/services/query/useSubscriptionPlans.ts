import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'

interface SubscriptionPlan {
  id: number
  organizationId: number
  billingInterval: 'month' | 'year'
  priceUSD: number
  trialDays: number
  stripePriceId: string | null
  active: boolean
  createdAt: string
  updatedAt: string
}

export const useSubscriptionPlans: ApiQueryHook<
  typeof QUERY_KEY.SUBSCRIPTION_PLANS,
  SubscriptionPlan[]
> = (queryParams, options = {}) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.SUBSCRIPTION_PLANS, ...queryParams],
    queryFn: async (context) => {
      const response = await api.getSubscriptionPlans(organization, {
        ...params,
        signal: context.signal
      })
      return (Array.isArray(response) ? response : response.data || []) as SubscriptionPlan[]
    },
    ...options
  })
}
