'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useCreateAdminSubscriptionPlan } from '@/services/mutation/useCreateAdminSubscriptionPlan'
import { useOrganization } from '@/hooks/useOrganization'
import { toast } from 'sonner'
import { useQueryClient } from '@tanstack/react-query'
import { QUERY_KEY } from '@/data/tanstack-key'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

interface AddSubscriptionPlanProps {
  availableIntervals: ('month' | 'year')[]
  disabled?: boolean
}

export const AddSubscriptionPlan: React.FC<AddSubscriptionPlanProps> = ({ availableIntervals, disabled = false }) => {
  const [open, setOpen] = useState(false)
  const [billingInterval, setBillingInterval] = useState<'month' | 'year'>(
    availableIntervals[0] || 'month'
  )
  const [price, setPrice] = useState<string>('')
  const { organization } = useOrganization()
  const queryClient = useQueryClient()

  const createPlan = useCreateAdminSubscriptionPlan({
    onSuccess: () => {
      toast.success('Subscription plan created successfully')
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.ADMIN_SUBSCRIPTION_PLANS, organization]
      })
      setOpen(false)
      setPrice('')
      setBillingInterval(availableIntervals[0] || 'month')
    },
    onError: (error: any) => {
      toast.error(error?.message || 'Failed to create subscription plan')
    }
  })

  const handleConfirm = () => {
    const priceValue = parseFloat(price)
    if (isNaN(priceValue) || priceValue <= 0) {
      toast.error('Please enter a valid price')
      return
    }

    createPlan.mutate([
      organization,
      {
        billingInterval,
        priceUSD: priceValue
      }
    ])
  }

  const handleCancel = () => {
    setPrice('')
    setBillingInterval(availableIntervals[0] || 'month')
    setOpen(false)
  }

  const handleButtonClick = () => {
    if (!disabled) {
      setOpen(true)
    }
  }

  return (
    <>
      {disabled ? (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="inline-block">
                <Button 
                  onClick={handleButtonClick} 
                  disabled={disabled}
                  className="bg-gray-300 text-gray-500 cursor-not-allowed hover:bg-gray-300"
                >
                  + Add Subscription Plan
                </Button>
              </div>
            </TooltipTrigger>
            <TooltipContent className="bg-white text-black border-2">
              <p>One organization can only have 1 active monthly plan and 1 active yearly plan</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ) : (
        <Button 
          onClick={handleButtonClick} 
          disabled={disabled}
        >
          + Add Subscription Plan
        </Button>
      )}

      <Dialog
        open={open}
        onOpenChange={(isOpen) => {
          setOpen(isOpen)
          if (!isOpen) {
            setPrice('')
            setBillingInterval(availableIntervals[0] || 'month')
          }
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Subscription Plan</DialogTitle>
            <DialogDescription>
              Create a new subscription plan for this organization
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="billingInterval" className="text-gray-600">
                Billing Cycle *
              </Label>
              <Select
                value={billingInterval}
                onValueChange={(value: 'month' | 'year') => setBillingInterval(value)}
              >
                <SelectTrigger id="billingInterval" className="mt-1">
                  <SelectValue placeholder="Select billing cycle" />
                </SelectTrigger>
                <SelectContent>
                  {availableIntervals.map((interval) => (
                    <SelectItem key={interval} value={interval}>
                      {interval === 'month' ? 'Monthly' : 'Yearly'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
                variant="form"
                className="mt-1"
                placeholder="Enter price"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outlined" type="button" onClick={handleCancel}>
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleConfirm}
              disabled={createPlan.isPending || !price || parseFloat(price) <= 0}
            >
              {createPlan.isPending ? 'Creating...' : 'Confirm'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
