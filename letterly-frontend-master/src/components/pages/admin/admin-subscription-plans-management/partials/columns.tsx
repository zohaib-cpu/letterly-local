import { ColumnDef } from '@tanstack/react-table'
import { SubscriptionPlanActions } from './subscription-plan-actions'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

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

export const columns: ColumnDef<SubscriptionPlan>[] = [
  {
    accessorKey: 'billingInterval',
    header: 'Billing Cycle',
    cell: ({ row }) => {
      const interval = row.original.billingInterval
      return <>{interval === 'month' ? 'Monthly' : 'Yearly'}</>
    }
  },
  {
    accessorKey: 'priceUSD',
    header: 'Price',
    cell: ({ row }) => {
      const price = row.original.priceUSD
      return <>${price.toFixed(2)}</>
    }
  },
  {
    accessorKey: 'stripePriceId',
    header: 'Stripe Price ID',
    cell: ({ row }) => {
      const priceId = row.original.stripePriceId
      return <>{priceId || '-'}</>
    }
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const plan = row.original
      const isDeleted = plan.isDeleted || false
      const isActive = plan.active && !isDeleted

      if (isDeleted) {
        return (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge size="table" className="!bg-red-100 !text-red-600 !border-red-300 !border-solid border" style={{ color: 'rgb(220, 38, 38)' }}>
                  Plan Deleted
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>This plan was deleted but is still visible because it has active subscriptions</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )
      }

      return (
        <Badge 
          size="table" 
          className={isActive ? '!bg-green-100 !text-green-600 !border-green-300 !border-solid border' : '!bg-gray-100 !text-gray-600 !border-gray-300 !border-solid border'}
          style={isActive ? { color: 'rgba(22, 163, 74, 1)' } : { color: 'rgba(75, 85, 99, 1)' }}
        >
          {isActive ? 'Active' : 'Inactive'}
        </Badge>
      )
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return <SubscriptionPlanActions data={row.original} />
    },
    header: ''
  }
]
