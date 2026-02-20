import Banner from '@/components/common/banner/banner'
import { TableSubscriptionPlans } from './partials/table-subscription-plans'

export const AdminSubscriptionPlansManagement = () => {
  return (
    <>
      <Banner title="Subscription Plan Management" />
      <TableSubscriptionPlans />
    </>
  )
}
