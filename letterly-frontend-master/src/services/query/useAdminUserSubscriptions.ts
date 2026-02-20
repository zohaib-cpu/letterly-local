import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'

interface AdminUserSubscription {
  id: number
  userId: number
  userName: string
  userEmail: string
  status:
    | 'active'
    | 'cancelled'
    | 'expired'
    | 'past_due'
    | 'trialing'
    | 'incomplete'
    | 'incomplete_expired'
  organizationId: number
  subscriptionPlanId: number
  billingInterval: 'month' | 'year'
  stripeSubscriptionId: string | null
  stripePriceId?: string | null
  currentPeriodStart: string
  currentPeriodEnd: string
  updatedAt: string
  planDeleted?: boolean
}

export const useAdminUserSubscriptions: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_USER_SUBSCRIPTIONS,
  AdminUserSubscription[]
> = (queryParams, options = {}) => {
  const [organization] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_USER_SUBSCRIPTIONS, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminUserSubscriptions(organization, {
        signal: context.signal
      })
    },
    ...options
  })
}
