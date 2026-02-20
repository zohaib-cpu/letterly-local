import { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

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

const STATUS_COLORS: Record<string, string> = {
  active: 'text-green-600',
  trialing: 'text-blue-600',
  incomplete: 'text-yellow-600',
  incomplete_expired: 'text-orange-600',
  past_due: 'text-red-600',
  cancelled: 'text-gray-500',
  expired: 'text-gray-500'
}

const STATUS_LABELS: Record<string, string> = {
  active: 'Active',
  trialing: 'Trialing',
  incomplete: 'Incomplete',
  incomplete_expired: 'Incomplete Expired',
  past_due: 'Past Due',
  cancelled: 'Cancelled',
  expired: 'Expired'
}

const formatDate = (dateString: string): string => {
  if (!dateString) return '-'
  return format(new Date(dateString), 'MMM dd, yyyy')
}

export const columns: ColumnDef<AdminUserSubscription>[] = [
  {
    accessorKey: 'userName',
    header: 'User Name',
    cell: ({ row }) => <>{row.original.userName}</>
  },
  {
    accessorKey: 'userEmail',
    header: 'Email',
    cell: ({ row }) => <>{row.original.userEmail}</>
  },
  {
    accessorKey: 'billingInterval',
    header: 'Plan',
    cell: ({ row }) => {
      const subscription = row.original
      const planText = subscription.billingInterval === 'month' ? 'Monthly' : 'Yearly'
      return <>{planText}</>
    }
  },
  {
    accessorKey: 'stripeSubscriptionId',
    header: 'Stripe Subscription ID',
    cell: ({ row }) => <>{row.original.stripeSubscriptionId || '-'}</>
  },
  {
    accessorKey: 'stripePriceId',
    header: 'Stripe Price ID',
    cell: ({ row }) => {
      const subscription = row.original
      const priceId = subscription.stripePriceId || '-'
      const isPlanDeleted = subscription.planDeleted || false

      if (isPlanDeleted) {
        return (
          <div className="flex items-center gap-2">
            <span>{priceId}</span>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Badge size="table" className="!bg-red-100 !text-red-600 !border-red-300 !border-solid border" style={{ color: 'rgb(220, 38, 38)' }}>
                    Plan Deleted
                  </Badge>
                </TooltipTrigger>
                <TooltipContent>
                  <p>
                    This plan was previously deleted but currently still has users subscribed to it
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        )
      }

      return <>{priceId}</>
    }
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.original.status
      return (
        <span className={STATUS_COLORS[status] || 'text-gray-500'}>
          {STATUS_LABELS[status] || status.replace(/_/g, ' ')}
        </span>
      )
    }
  },
  {
    accessorKey: 'currentPeriodStart',
    header: 'Period Start',
    cell: ({ row }) => <>{formatDate(row.original.currentPeriodStart)}</>
  },
  {
    accessorKey: 'currentPeriodEnd',
    header: 'Period End',
    cell: ({ row }) => <>{formatDate(row.original.currentPeriodEnd)}</>
  },
  {
    accessorKey: 'updatedAt',
    header: 'Last Updated',
    cell: ({ row }) => <>{formatDate(row.original.updatedAt)}</>
  }
]
