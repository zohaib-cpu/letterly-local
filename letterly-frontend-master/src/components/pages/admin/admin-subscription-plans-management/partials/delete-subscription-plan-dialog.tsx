'use client'

import React, { useMemo } from 'react'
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
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { useOrganization } from '@/hooks/useOrganization'
import { useDeleteAdminSubscriptionPlan } from '@/services/mutation/useDeleteAdminSubscriptionPlan'
import { useAdminUserSubscriptions } from '@/services/query/useAdminUserSubscriptions'
import { useQueryClient } from '@tanstack/react-query'
import { QUERY_KEY } from '@/data/tanstack-key'
import { toast } from 'sonner'
import { Trash2, Users, AlertCircle } from 'lucide-react'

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
  isDeleted?: boolean
  hasActiveSubscriptions?: boolean
}

interface DeleteSubscriptionPlanDialogProps {
  data: SubscriptionPlan
  variant?: 'menuItem' | 'button'
  onClose?: () => void
}

export const DeleteSubscriptionPlanDialog: React.FC<DeleteSubscriptionPlanDialogProps> = ({
  data,
  variant = 'menuItem',
  onClose
}) => {
  const { organization } = useOrganization()
  const { data: userSubscriptions } = useAdminUserSubscriptions([organization])
  const queryClient = useQueryClient()
  const [open, setOpen] = React.useState(false)
  
  const deletePlan = useDeleteAdminSubscriptionPlan({
    onSuccess: async () => {
      toast.success('Subscription plan deleted successfully')
      setOpen(false)
      // Explicitly refetch the admin subscription plans query
      await queryClient.refetchQueries({
        predicate: (query) => 
          query.queryKey[0] === QUERY_KEY.ADMIN_SUBSCRIPTION_PLANS &&
          query.queryKey[1] === organization
      })
      onClose?.()
    },
    onError: (error: any) => {
      toast.error(error?.message || 'Failed to delete subscription plan')
    }
  })

  const handleDelete = () => {
    deletePlan.mutate([organization, data.id])
  }

  const billingIntervalText = data.billingInterval === 'month' ? 'Monthly' : 'Yearly'
  const hasActiveSubscriptions = data.hasActiveSubscriptions || false

  // Calculate active subscriptions for this plan
  const activeSubscriptionsForPlan = useMemo(() => {
    if (!userSubscriptions) return []
    return userSubscriptions.filter(
      (sub) =>
        sub.subscriptionPlanId === data.id &&
        (sub.status === 'active' || sub.status === 'trialing')
    )
  }, [userSubscriptions, data.id])

  const activeSubscriptionCount = activeSubscriptionsForPlan.length

  const triggerContent = {
    menuItem: (
      <DropdownMenuItem
        onSelect={(e) => e.preventDefault()}
        disabled={data.isDeleted}
        className={data.isDeleted ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      >
        <Trash2 className="mr-2 h-4 w-4" />
        Delete
      </DropdownMenuItem>
    ),
    button: (
      <button
        type="button"
        disabled={data.isDeleted}
        className={`flex items-center gap-2 px-3 py-2 rounded ${
          data.isDeleted
            ? 'opacity-50 cursor-not-allowed'
            : 'hover:bg-gray-100 cursor-pointer'
        }`}
      >
        <Trash2 className="h-4 w-4" />
        Delete
      </button>
    )
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild disabled={data.isDeleted}>
        {triggerContent[variant]}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to delete this subscription plan?</AlertDialogTitle>
          <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <div className="space-y-4 py-4">
          <div className="p-3 bg-gray-50 rounded-md">
            <p className="font-medium text-sm mb-1">Plan Details:</p>
            <p className="text-sm text-gray-600">
              {billingIntervalText} - ${data.priceUSD.toFixed(2)}
            </p>
          </div>
          {activeSubscriptionCount > 0 && (
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
              <div className="flex items-start gap-2 mb-2">
                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-yellow-900 mb-1">
                    Active Subscriptions Found
                  </p>
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-yellow-700" />
                    <p className="text-sm text-yellow-800">
                      <strong>{activeSubscriptionCount}</strong> student user
                      {activeSubscriptionCount === 1 ? ' has' : 's have'} an active subscription
                      to this plan.
                    </p>
                  </div>
                  <div className="mt-3 space-y-1 text-sm text-yellow-800">
                    <p className="font-medium">What will happen:</p>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                      <li>
                        The plan will be marked as deleted, but existing subscriptions will{' '}
                        <strong>continue to work normally</strong>
                      </li>
                      <li>
                        Students will still be able to access their subscription and all features
                        until they cancel or the subscription expires
                      </li>
                      <li>
                        This plan will <strong>no longer be available</strong> for new
                        subscriptions
                      </li>
                      <li>
                        The Stripe price will remain active until all subscriptions end, then it
                        will be automatically archived
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeSubscriptionCount === 0 && (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> This plan has no active subscriptions. It will be deleted
                and the Stripe price will be archived immediately.
              </p>
            </div>
          )}
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deletePlan.isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={deletePlan.isPending}
          >
            {deletePlan.isPending ? 'Deleting...' : 'Delete'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
