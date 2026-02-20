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
  stripeProductId: string | null
  active: boolean
  createdAt: string
  updatedAt: string
  isDeleted?: boolean
  hasActiveSubscriptions?: boolean
}

export const useAdminSubscriptionPlans: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_SUBSCRIPTION_PLANS,
  SubscriptionPlan[]
> = (queryParams, options = {}) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_SUBSCRIPTION_PLANS, ...queryParams],
    queryFn: async (context) => {
      const response = await api.getAdminSubscriptionPlans(organization, {
        ...params,
        signal: context.signal
      })
      return (Array.isArray(response) ? response : response.data || []) as SubscriptionPlan[]
    },
    ...options
  })
}
