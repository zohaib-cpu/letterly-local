import { MenuSkeletonLoader } from 'components/common/side-menu/partials/menu-skeleton-loader'
import { Params } from 'next/dist/shared/lib/router/utils/route-matcher'

import MenuElements from 'components/common/side-menu/partials/menu-elements'

import { useStudentMenu } from '../hooks/useStudentMenu'

export default function SideStudentMenu({ params }: { params: Params }) {
  const { menuItems, isPending } = useStudentMenu({ params })

  if (isPending) {
    return <MenuSkeletonLoader />
  }

  return <MenuElements data={menuItems} />
}
