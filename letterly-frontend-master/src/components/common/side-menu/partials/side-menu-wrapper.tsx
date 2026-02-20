'use client'

import React from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Button } from 'components/ui/button'
import { cn } from '@/utils/cn'
import { useMenuContext } from '@/components/pages/shared/shared-scope-layout/partials/menu-provider'

interface SideMenuWrapperProps {
  children: React.ReactNode
}

const DesktopToggleButton: React.FC = () => {
  const { isMenuCollapsed, toggleCollapse, isMobile } = useMenuContext()

  // Don't show toggle button on mobile
  if (isMobile) {
    return null
  }

  return (
    <Button
      onClick={toggleCollapse}
      variant="ghost"
      size="icon"
      className={cn(
        'absolute top-4 z-50 h-6 w-6 rounded-full bg-white border border-gray-200 shadow-md',
        'hover:bg-gray-50 hover:shadow-lg transition-all duration-200',
        'items-center justify-center p-0 hidden lg:flex'
      )}
      style={{
        right: '-12px'
      }}
      aria-label={isMenuCollapsed ? 'Expand menu' : 'Collapse menu'}
    >
      {isMenuCollapsed ? (
        <ChevronRight className="h-3 w-3 text-gray-600" />
      ) : (
        <ChevronLeft className="h-3 w-3 text-gray-600" />
      )}
    </Button>
  )
}

const MobileCloseButton: React.FC = () => {
  const { isMobile, toggleMobileMenu } = useMenuContext()

  // Only show on mobile
  if (!isMobile) {
    return null
  }

  return (
    <Button
      onClick={toggleMobileMenu}
      variant="ghost"
      size="icon"
      className="h-6 w-6 rounded-full hover:bg-gray-100 self-center"
      aria-label="Close menu"
    >
      <X className="h-3 w-3 text-gray-600" />
    </Button>
  )
}

export const SideMenuWrapper: React.FC<SideMenuWrapperProps> = ({ children }) => {
  const { isMenuCollapsed, isMobile, isMobileMenuVisible } = useMenuContext()

  return (
    <aside
      className={cn(
        'bg-white flex flex-col shadow-xl fixed transition-all duration-300 ease-in-out',
        // Responsive padding and margins - tighter spacing on mobile
        isMobile
          ? 'py-1 px-1 rounded-2xl'
          : 'py-2 px-1 space-y-1 rounded-2xl lg:py-4 lg:rounded-3xl',
        // Width based on collapsed state - mobile uses narrow width like collapsed desktop
        isMobile
          ? 'w-[60px] px-1'
          : isMenuCollapsed
            ? 'w-[60px] lg:w-[80px] lg:px-2'
            : 'w-[240px] lg:w-[290px]',
        // Mobile positioning and visibility - higher z-index to float over content
        isMobile ? 'top-3 right-3 z-50' : 'top-2.5 left-2.5 z-40',
        // Mobile visibility states - show briefly during hydration, then hide
        isMobile && !isMobileMenuVisible && 'translate-x-full opacity-0 pointer-events-none',
        isMobile && isMobileMenuVisible && 'translate-x-0 opacity-100',
        // Desktop always visible unless collapsed
        !isMobile && 'translate-x-0 opacity-100'
      )}
      style={{
        // Only set height, let CSS classes handle positioning
        height: 'calc(100vh - 24px)',
        // Ensure menu stays within viewport bounds on mobile
        ...(isMobile && {
          maxWidth: 'calc(100vw - 24px)',
          maxHeight: 'calc(100vh - 24px)'
        })
      }}
    >
      <DesktopToggleButton />
      <MobileCloseButton />
      <div
        className={cn('overflow-hidden flex flex-col flex-1', isMobile ? 'space-y-0' : 'space-y-1')}
      >
        {children}
      </div>
    </aside>
  )
}
