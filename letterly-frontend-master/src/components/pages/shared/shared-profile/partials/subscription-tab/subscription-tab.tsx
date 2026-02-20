'use client'

import React from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { useMySubscriptions } from '@/services/query/useMySubscriptions'
import { SubscriptionStatus } from './partials/subscription-status'
import { SubscriptionPlans } from './partials/subscription-plans'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { RefreshCw } from 'lucide-react'

export const SubscriptionTab = () => {
  const { organization } = useOrganization()
  const {
    data: subscriptions,
    isPending,
    isError,
    refetch,
    isRefetching
  } = useMySubscriptions([organization])

  if (isPending) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
        <p>Failed to load subscription information. Please try again later.</p>
      </div>
    )
  }

  // Check if user has an active subscription
  const activeSubscription = subscriptions?.find(
    (sub) => sub.status === 'active' || sub.status === 'trialing'
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Subscription</h2>
        <Button
          variant="outlined"
          size="sm"
          onClick={() => refetch()}
          disabled={isRefetching || isPending}
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${isRefetching ? 'animate-spin' : ''}`} />
          {isRefetching ? 'Refreshing...' : 'Refresh'}
        </Button>
      </div>
      {activeSubscription ? (
        <SubscriptionStatus subscription={activeSubscription} />
      ) : (
        <SubscriptionPlans />
      )}
    </div>
  )
}
