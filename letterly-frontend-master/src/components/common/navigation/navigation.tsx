import React from 'react'
import NavAvatar from 'components/common/navigation/partials/nav-avatar'
import { USER_TYPE } from '../../../data/user-type'
import BtnMeetingPortal from './partials/btn-meeting-portal'
import { NavSearch } from './partials/nav-search'
import NavNotifications from 'components/common/navigation/partials/nav-notifications'
import { OrganizationBanner } from './partials/organization-banner'
import { NavigationWrapper } from './partials/navigation-wrapper'
import { NavigationContent } from './partials/navigation-content'
import { MobileMenuButton } from './partials/mobile-menu-button'

interface NavigationProps {
  menuType: USER_TYPE
  params: { organization: string }
}

export const Navigation: React.FC<NavigationProps> = async ({ menuType, params }) => {
  return (
    <NavigationWrapper backgroundBanner={<OrganizationBanner params={params} />}>
      <NavigationContent>
        <div className="flex items-center gap-4">
          {(menuType === 'STUDENT' || menuType === 'COACH') && <NavSearch />}
        </div>

        <div className="flex items-center gap-4">
          <NavNotifications />
          {(menuType === 'STUDENT' || menuType === 'COACH') && <BtnMeetingPortal />}
          <NavAvatar />
          <MobileMenuButton />
        </div>
      </NavigationContent>
    </NavigationWrapper>
  )
}
