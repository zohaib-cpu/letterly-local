'use client'

import MenuType from 'components/common/side-menu/partials/menu-type'
import { ScrollArea } from 'components/ui/scroll-area'
import React from 'react'
import { SelectorOrganization } from '../../pages/letterly-administrator/letterly-administrator-dashboard/partials/selector-organization'
import { SelectorStudents } from '../../pages/parent/parent-dashboard/partials/selector-students'
import { FormInviteBanner } from './partials/form-invite-banner/form-invite-banner'
import { MenuParams } from './types'
import { UserInfo } from './partials/user-info'
import { OrganizationLogo } from './partials/organization-logo'
import { SideMenuWrapper } from './partials/side-menu-wrapper'
import { useMenuContext } from '@/components/pages/shared/shared-scope-layout/partials/menu-provider'
import { cn } from '@/utils/cn'

const getPortalName = (menuType: MenuParams['menuType']): string => {
  switch (menuType) {
    case 'STUDENT':
      return 'Student Portal'
    case 'COACH':
      return 'Coach Portal'
    case 'ADMIN':
      return 'Admin Portal'
    case 'LETTERLY_ADMINISTRATOR':
      return 'Letterly Administrator Portal'
    case 'SUPER_ADMIN':
      return 'Super Admin Portal'
    case 'PARENT':
      return 'Parent Portal'
    case 'GUARDIAN':
      return 'Guardian Portal'
    case 'MASTER_COACH':
      return 'Master Coach Portal'
    case 'TEACHER':
      return 'Teacher Portal'
    default:
      return 'Portal'
  }
}

const SideMenuContent: React.FC<MenuParams> = ({ menuType, params }) => {
  const { isMenuCollapsed } = useMenuContext()

  return (
    <SideMenuWrapper>
      <div
        className={cn(
          'self-center items-center flex flex-col',
          isMenuCollapsed ? 'space-y-1 py-2' : 'space-y-2'
        )}
      >
        {!isMenuCollapsed && <OrganizationLogo params={params} />}
        {!isMenuCollapsed && (
          <>
            <p className="font-bold text-center text-sm">{getPortalName(menuType)}</p>
            <UserInfo />
            {menuType === 'LETTERLY_ADMINISTRATOR' && (
              <div className="flex items-center justify-center self-center mb-4 w-full">
                <SelectorOrganization />
              </div>
            )}
            {menuType === 'PARENT' && (
              <div className="flex items-center justify-center self-center mb-4">
                <SelectorStudents />
              </div>
            )}
          </>
        )}
      </div>

      <div className="flex flex-col flex-grow overflow-hidden">
        <ScrollArea
          className={`flex-grow ${isMenuCollapsed ? 'px-0.5 lg:px-1' : 'px-1.5 lg:px-2.5'}`}
        >
          <MenuType params={params} menuType={menuType} />
        </ScrollArea>

        {!isMenuCollapsed && (menuType === 'PARENT' || menuType === 'STUDENT') && (
          <FormInviteBanner />
        )}
      </div>
    </SideMenuWrapper>
  )
}

export const SideMenu: React.FC<MenuParams> = ({ menuType, params }) => {
  return <SideMenuContent menuType={menuType} params={params} />
}
