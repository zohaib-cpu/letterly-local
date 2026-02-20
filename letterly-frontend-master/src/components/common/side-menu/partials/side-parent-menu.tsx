import { MenuSkeletonLoader } from 'components/common/side-menu/partials/menu-skeleton-loader'

import MenuElements from 'components/common/side-menu/partials/menu-elements'
import { useOrganization } from '../../../../hooks/useOrganization'
import { useParentChildDetails } from '../../../../hooks/useParentChildDetails'
import { useScope } from '../../../../hooks/useScope'
import { useParentChildMenu } from '../hooks/useParentChildMenu'
import { useParentMenu } from '../hooks/useParentMenu'
import React from 'react'

export default function SideParentMenu() {
  const { studentId, parentHeaders } = useParentChildDetails()
  const { currentScope } = useScope()
  const { organization } = useOrganization()

  const isStudentSelected = !!studentId

  const { menuItems: parentItems, isPending: isParentMenuPending } = useParentMenu({
    isStudentSelected
  })

  const { menuItems: studentItems, isPending: isStudentMenuPending } = useParentChildMenu({
    params: {
      currentScope,
      parentHeaders,
      organization
    }
  })

  const isPending = !isStudentSelected ? isParentMenuPending : isStudentMenuPending

  if (isPending) {
    return <MenuSkeletonLoader />
  }

  const menuItems = !isStudentSelected ? parentItems : studentItems

  return <MenuElements data={menuItems} />
}
