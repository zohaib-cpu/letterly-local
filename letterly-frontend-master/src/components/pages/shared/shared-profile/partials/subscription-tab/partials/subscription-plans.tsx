'use client'

import React, { useState } from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { useSubscriptionPlans } from '@/services/query/useSubscriptionPlans'
import { useCreateSubscriptionCheckout } from '@/services/mutation/useCreateSubscriptionCheckout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from 'sonner'

export const SubscriptionPlans = () => {
  const { organization } = useOrganization()
  const [loadingPlanId, setLoadingPlanId] = useState<number | null>(null)
  const { data: plans, isPending, isError } = useSubscriptionPlans([organization])

  const createCheckout = useCreateSubscriptionCheckout({
    onSuccess: (data) => {
      if (data?.checkoutUrl) {
        window.location.href = data.checkoutUrl
      } else {
        toast.error('Failed to get checkout URL')
        setLoadingPlanId(null)
      }
    },
    onError: (error: any) => {
      toast.error(error?.message || 'Failed to create checkout session')
      setLoadingPlanId(null)
    }
  })

  const handleSubscribe = (planId: number) => {
    setLoadingPlanId(planId)
    const successUrl = `${window.location.origin}/${organization}/subscription/success`
    const cancelUrl = `${window.location.origin}/${organization}/subscription/cancel`

    createCheckout.mutate([
      organization,
      {
        subscriptionPlanId: planId,
        successUrl,
        cancelUrl
      }
    ])
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(price)
  }

  if (isPending) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
        <p>Failed to load subscription plans. Please try again later.</p>
      </div>
    )
  }

  // Filter out inactive plans (safety measure - backend should already filter)
  const activePlans = plans?.filter((plan) => plan.active === true) || []

  if (!activePlans || activePlans.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-gray-600">
        <p>No subscription plans are currently available.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold">Available Subscription Plans</h2>
        <p className="mt-1 text-sm text-gray-600">
          Choose a plan to get access to all subscription programs in your organization
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {activePlans.map((plan) => {
          const isLoading = loadingPlanId === plan.id
          const isYearly = plan.billingInterval === 'year'
          const monthlyPrice = isYearly ? plan.priceUSD / 12 : plan.priceUSD

          return (
            <Card key={plan.id} className="relative">
              {isYearly && (
                <div className="absolute right-4 top-4">
                  <Badge variant="active">Best Value</Badge>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-xl capitalize">{plan.billingInterval}ly Plan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold">{formatPrice(plan.priceUSD)}</span>
                    <span className="text-sm text-gray-500">
                      /{plan.billingInterval === 'month' ? 'month' : 'year'}
                    </span>
                  </div>
                  {isYearly && (
                    <p className="mt-1 text-sm text-gray-600">
                      {formatPrice(monthlyPrice)}/month billed annually
                    </p>
                  )}
                </div>

                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Access to all subscription programs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Unlimited access to premium content</span>
                  </li>
                </ul>

                <Button
                  className="w-full"
                  onClick={() => handleSubscribe(plan.id)}
                  disabled={isLoading}
                  isLoading={isLoading}
                >
                  {isLoading ? 'Processing...' : 'Subscribe Now'}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
