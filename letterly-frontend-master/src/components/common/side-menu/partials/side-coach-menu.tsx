import { useCoachMenu } from 'components/common/side-menu/hooks/useCoachMenu'
import { MenuSkeletonLoader } from 'components/common/side-menu/partials/menu-skeleton-loader'
import { Params } from 'next/dist/shared/lib/router/utils/route-matcher'

import MenuElements from 'components/common/side-menu/partials/menu-elements'

export default function SideCoachMenu({ params }: { params: Params }) {
  const { menuItems, isPending } = useCoachMenu({ params })

  if (isPending) {
    return <MenuSkeletonLoader />
  }

  return <MenuElements data={menuItems} />
}
