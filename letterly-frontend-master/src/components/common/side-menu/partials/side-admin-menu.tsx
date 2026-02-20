import { useAdminMenu } from 'components/common/side-menu/hooks/useAdminMenu'
import { MenuSkeletonLoader } from 'components/common/side-menu/partials/menu-skeleton-loader'

import MenuElements from 'components/common/side-menu/partials/menu-elements'

export default function SideAdminMenu() {
  const { menuItems: adminItems, isPending } = useAdminMenu()

  if (isPending) {
    return <MenuSkeletonLoader />
  }

  return <MenuElements data={adminItems} />
}
