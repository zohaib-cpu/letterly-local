import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'

interface UserSubscription {
  id: number
  status: 'active' | 'cancelled' | 'expired' | 'past_due' | 'trialing'
  organizationId: number
  organizationName: string
  subscriptionPlanId: number
  billingInterval: 'month' | 'year'
  priceUSD: number
  currentPeriodStart: string
  currentPeriodEnd: string
  stripeSubscriptionId?: string | null
  createdAt: string
  updatedAt: string
  planDeleted?: boolean
}

export const useMySubscriptions: ApiQueryHook<
  typeof QUERY_KEY.MY_SUBSCRIPTIONS,
  UserSubscription[]
> = (queryParams, options = {}) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.MY_SUBSCRIPTIONS, ...queryParams],
    queryFn: async (context) => {
      const response = await api.getMySubscriptions(organization, {
        ...params,
        signal: context.signal
      })
      return (Array.isArray(response) ? response : response.data || []) as UserSubscription[]
    },
    refetchOnMount: true, // Always refetch when component mounts to get latest subscription status
    staleTime: 0, // Consider data stale immediately so it refetches
    ...options
  })
}
