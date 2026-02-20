'use client'

import React, { useState } from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useUpdateAdminSubscriptionPlanPrice } from '@/services/mutation/useUpdateAdminSubscriptionPlanPrice'
import { useUpdateAdminSubscriptionPlanActive } from '@/services/mutation/useUpdateAdminSubscriptionPlanActive'
import { useOrganization } from '@/hooks/useOrganization'
import { toast } from 'sonner'
import { useQueryClient } from '@tanstack/react-query'
import { QUERY_KEY } from '@/data/tanstack-key'
import { Switch } from '@/components/ui/switch'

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

interface ViewEditSubscriptionPlanProps {
  data: SubscriptionPlan
}

export const ViewEditSubscriptionPlan: React.FC<ViewEditSubscriptionPlanProps> = ({ data }) => {
  const [open, setOpen] = useState(false)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [price, setPrice] = useState<string>(String(data.priceUSD))
  const [active, setActive] = useState<boolean>(data.active)
  const { organization } = useOrganization()
  const queryClient = useQueryClient()

  const updatePrice = useUpdateAdminSubscriptionPlanPrice({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.ADMIN_SUBSCRIPTION_PLANS, organization]
      })
    },
    onError: (error: any) => {
      toast.error(error?.message || 'Failed to update subscription plan price')
      setShowConfirmDialog(false)
    }
  })

  const updateActive = useUpdateAdminSubscriptionPlanActive({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.ADMIN_SUBSCRIPTION_PLANS, organization]
      })
    },
    onError: (error: any) => {
      toast.error(error?.message || 'Failed to update subscription plan active status')
      setShowConfirmDialog(false)
    }
  })

  const handleUpdate = () => {
    const newPrice = parseFloat(price)
    const priceChanged = newPrice !== data.priceUSD
    const activeChanged = active !== data.active

    // Check if anything changed
    if (!priceChanged && !activeChanged) {
      toast.error('No changes to save')
      return
    }

    // Validate price if it changed
    if (priceChanged) {
      if (isNaN(newPrice) || newPrice <= 0) {
        toast.error('Please enter a valid price')
        return
      }
    }

    setShowConfirmDialog(true)
  }

  const handleConfirm = async () => {
    const newPrice = parseFloat(price)
    const priceChanged = newPrice !== data.priceUSD
    const activeChanged = active !== data.active

    try {
      // Update price if changed
      if (priceChanged) {
        await updatePrice.mutateAsync([organization, data.id, { priceUSD: newPrice }])
        toast.success('Subscription plan price updated successfully')
      }

      // Update active status if changed
      if (activeChanged) {
        await updateActive.mutateAsync([organization, data.id, { active }])
        toast.success(`Subscription plan ${active ? 'activated' : 'deactivated'} successfully`)
      }

      // Close dialogs and reset state
      setOpen(false)
      setShowConfirmDialog(false)
      setPrice(String(data.priceUSD))
      setActive(data.active)
    } catch (error) {
      // Error handling is done in individual mutation callbacks
      // Just close the confirmation dialog on error
      setShowConfirmDialog(false)
    }
  }

  const handleCancel = () => {
    setPrice(String(data.priceUSD))
    setActive(data.active)
    setOpen(false)
    setShowConfirmDialog(false)
  }

  const handleActiveToggle = (checked: boolean) => {
    // Only update local state - changes will be saved when "Update" button is clicked
    setActive(checked)
  }

  return (
    <>
      <DropdownMenuItem
        onSelect={(e) => {
          e.preventDefault()
          setOpen(true)
        }}
        className="cursor-pointer"
      >
        View / Edit
      </DropdownMenuItem>

      <Dialog
        open={open}
        onOpenChange={(isOpen) => {
          setOpen(isOpen)
          if (!isOpen) {
            // Reset price and active status when dialog closes
            setPrice(String(data.priceUSD))
            setActive(data.active)
            setShowConfirmDialog(false)
          }
        }}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Subscription Plan Details</DialogTitle>
            <DialogDescription>View and update subscription plan information</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label className="text-gray-600">Billing Cycle</Label>
              <p className="text-lg mt-1">
                {data.billingInterval === 'month' ? 'Monthly' : 'Yearly'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-gray-600">Stripe Price ID</Label>
                <p className="text-sm mt-1 text-gray-500 break-all">{data.stripePriceId || '-'}</p>
              </div>
              <div>
                <Label className="text-gray-600">Status</Label>
                <div className="flex items-center space-x-3 mt-1">
                  <Switch
                    checked={active}
                    onCheckedChange={handleActiveToggle}
                    disabled={data.isDeleted}
                  />
                  <span className={`text-lg ${active ? 'text-green-600' : 'text-gray-500'}`}>
                    {active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="price" className="text-gray-600">
                Price (USD) *
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="mt-1 border border-black rounded-md"
                placeholder="Enter price"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" type="button" onClick={handleCancel}>
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleUpdate}
              disabled={
                updatePrice.isPending ||
                updateActive.isPending ||
                (price === String(data.priceUSD) && active === data.active)
              }
            >
              Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog
        open={showConfirmDialog}
        onOpenChange={(isOpen) => {
          setShowConfirmDialog(isOpen)
          if (!isOpen && !updatePrice.isPending) {
            // If user closes confirmation without confirming, don't reset price
            // (they might want to adjust it)
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Update</DialogTitle>
            <DialogDescription>
              {(() => {
                const newPrice = parseFloat(price)
                const priceChanged = newPrice !== data.priceUSD
                const activeChanged = active !== data.active
                const changes = []

                if (priceChanged) {
                  changes.push('price')
                }
                if (activeChanged) {
                  changes.push(`status to ${active ? 'active' : 'inactive'}`)
                }

                if (priceChanged && activeChanged) {
                  return `The new price will take effect for existing users in the next billing cycle, and the plan will be ${active ? 'activated' : 'deactivated'}. Are you sure?`
                } else if (priceChanged) {
                  return 'The new price will take effect for existing users in the next billing cycle. Are you sure?'
                } else if (activeChanged) {
                  return `The plan will be ${active ? 'activated' : 'deactivated'}. Are you sure?`
                }
                return 'Are you sure?'
              })()}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" type="button" onClick={() => setShowConfirmDialog(false)}>
              No
            </Button>
            <Button
              type="button"
              onClick={handleConfirm}
              disabled={updatePrice.isPending || updateActive.isPending}
            >
              {updatePrice.isPending || updateActive.isPending ? 'Updating...' : 'Yes'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
