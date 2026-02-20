import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { ViewEditSubscriptionPlan } from './subscription-plan-dialog/view-edit-subscription-plan'
import { DeleteSubscriptionPlanDialog } from './delete-subscription-plan-dialog'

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

export const SubscriptionPlanActions = ({ data }: { data: SubscriptionPlan }) => {
  return (
    <ActionsEllipsisDropdown>
      <ViewEditSubscriptionPlan data={data} />
      <DeleteSubscriptionPlanDialog data={data} />
    </ActionsEllipsisDropdown>
  )
}
