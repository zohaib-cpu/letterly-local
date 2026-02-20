'use client'

import React, { useState } from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { useCancelSubscription } from '@/services/mutation/useCancelSubscription'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { format } from 'date-fns'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog'
import { toast } from 'sonner'

interface SubscriptionStatusProps {
  subscription: {
    id: number
    status: 'active' | 'cancelled' | 'expired' | 'past_due' | 'trialing'
    organizationName: string
    billingInterval: 'month' | 'year'
    priceUSD: number
    currentPeriodStart: string
    currentPeriodEnd: string
    stripeSubscriptionId?: string | null
  }
}

export const SubscriptionStatus: React.FC<SubscriptionStatusProps> = ({ subscription }) => {
  const { organization } = useOrganization()
  const [isCancelling, setIsCancelling] = useState(false)
  const cancelSubscription = useCancelSubscription({
    onMutate: () => {
      setIsCancelling(true)
    },
    onSuccess: (data) => {
      toast.success(
        data?.message || 'Subscription will be cancelled at the end of the billing period'
      )
      setIsCancelling(false)
    },
    onError: (error: any) => {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        error?.error ||
        'Failed to cancel subscription'
      toast.error(errorMessage)
      setIsCancelling(false)
    },
    onSettled: () => {
      setIsCancelling(false)
    }
  })

  const handleCancel = () => {
    cancelSubscription.mutate([organization, subscription.id, { cancelAtPeriodEnd: true }])
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'active':
        return 'active'
      case 'trialing':
        return 'in_progress'
      case 'cancelled':
        return 'inactive'
      case 'expired':
        return 'inactive'
      case 'past_due':
        return 'destructive'
      default:
        return 'default'
    }
  }

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy')
    } catch {
      return dateString
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(price)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Subscription Status</CardTitle>
            <CardDescription className="mt-1">
              Your subscription grants access to ALL subscription programs in{' '}
              {subscription.organizationName}
            </CardDescription>
          </div>
          <Badge variant={getStatusBadgeVariant(subscription.status)}>{subscription.status}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-medium text-gray-500">Billing Interval</p>
            <p className="text-lg font-semibold capitalize">{subscription.billingInterval}ly</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Price</p>
            <p className="text-lg font-semibold">
              {formatPrice(subscription.priceUSD)}/
              {subscription.billingInterval === 'month' ? 'mo' : 'yr'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-medium text-gray-500">Current Period Start</p>
            <p className="text-base">{formatDate(subscription.currentPeriodStart)}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Current Period End</p>
            <p className="text-base">{formatDate(subscription.currentPeriodEnd)}</p>
          </div>
        </div>

        {subscription.status === 'active' || subscription.status === 'trialing' ? (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outlined" className="w-full sm:w-auto">
                Cancel Subscription
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Cancel Subscription</AlertDialogTitle>
                <AlertDialogDescription>
                  Your subscription will remain active until the end of the current billing period (
                  {formatDate(subscription.currentPeriodEnd)}). You will continue to have access to
                  all subscription content until then.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel disabled={isCancelling}>Keep Subscription</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleCancel}
                  disabled={isCancelling}
                  className="bg-red-600 hover:bg-red-700"
                >
                  {isCancelling ? 'Cancelling...' : 'Cancel Subscription'}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ) : null}
      </CardContent>
    </Card>
  )
}
