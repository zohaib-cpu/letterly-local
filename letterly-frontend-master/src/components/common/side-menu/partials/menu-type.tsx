'use client'

import SideCoachMenu from 'components/common/side-menu/partials/side-coach-menu'
import SideStudentMenu from 'components/common/side-menu/partials/side-student-menu'
import { MenuParams } from 'components/common/side-menu/types'
import { Params } from 'next/dist/shared/lib/router/utils/route-matcher'
import SideParentMenu from './side-parent-menu'
import SideLetterlyAdministratorMenu from '@/components/common/side-menu/partials/side-letterly-administrator-menu'
import SideAdminMenu from './side-admin-menu'

export default function MenuType({
  params,
  menuType
}: {
  params: Params
  menuType: MenuParams['menuType']
}) {
  switch (menuType) {
    case 'STUDENT':
      return <SideStudentMenu params={params} />
    case 'COACH':
      return <SideCoachMenu params={params} />
    case 'SUPER_ADMIN':
      return <SideAdminMenu />
    case 'ADMIN':
      return <SideAdminMenu />
    case 'LETTERLY_ADMINISTRATOR':
      return <SideLetterlyAdministratorMenu />
    case 'PARENT':
      return <SideParentMenu />
    case 'GUARDIAN':
      return undefined
    case 'MASTER_COACH':
      return undefined
    case 'TEACHER':
      return undefined
    default:
      return <SideAdminMenu />
  }
}
