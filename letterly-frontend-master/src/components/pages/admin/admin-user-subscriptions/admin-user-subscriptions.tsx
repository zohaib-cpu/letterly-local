import Banner from '@/components/common/banner/banner'
import { TableUserSubscriptions } from './partials/table-user-subscriptions'

export const AdminUserSubscriptions = () => {
  return (
    <>
      <Banner title="User Subscriptions" />
      <TableUserSubscriptions />
    </>
  )
}
