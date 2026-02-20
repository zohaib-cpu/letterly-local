import React from 'react'
import { Breadcrumbs } from '../../../common/breadcrumbs/breadcrumbs'
import { Navigation } from '../../../common/navigation/navigation'
import { SideMenu } from '../../../common/side-menu/side-menu'
import { USER_TYPE } from '@/data/user-type'
import { DialogPasswordExpired } from '@/components/common/dialogs/dialog-password-expired/dialog-password-expired'
import { SsoStateConfirm } from '@/components/common/sso-state-confirm/sso-state-confirm'
import { MenuContextProvider } from './partials/menu-provider'
import { GoogleTagManagerCleanup } from './partials/google-tag-manager-cleanup'
import { DynamicMainContent } from './partials/dynamic-main-content'
import { MobileBackdrop } from './partials/mobile-backdrop'

export interface SharedLayoutProps {
  children: React.ReactNode
  params: { organization: string }
  menuType: USER_TYPE
}

export default async function SharedScopeLayout({
  children,
  params,
  menuType
}: Readonly<SharedLayoutProps>) {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <GoogleTagManagerCleanup />
      <MenuContextProvider>
        {/* Header - Full width at top */}
        <Navigation menuType={menuType} params={params} />

        {/* Floating side menu */}
        <SideMenu menuType={menuType} params={params} />

        {/* Mobile backdrop overlay */}
        <MobileBackdrop />

        {/* Main content area */}
        <div className="min-h-[calc(100vh-107px)]">
          <DynamicMainContent>
            <Breadcrumbs />
            <DialogPasswordExpired />
            <SsoStateConfirm />
            {children}
          </DynamicMainContent>
        </div>
      </MenuContextProvider>
    </div>
  )
}
