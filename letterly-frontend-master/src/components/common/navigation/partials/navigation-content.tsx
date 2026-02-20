'use client'

import React from 'react'
import { useMenuContext } from '@/components/pages/shared/shared-scope-layout/partials/menu-provider'
import { cn } from '@/utils/cn'

interface NavigationContentProps {
  children: React.ReactNode
}

export const NavigationContent: React.FC<NavigationContentProps> = ({ children }) => {
  const { isMenuCollapsed, isMobile } = useMenuContext()

  return (
    <div
      className={cn(
        'flex justify-between w-full px-4 lg:px-6 h-[50px] z-10 transition-all duration-300 ease-in-out',
        isMobile ? undefined : isMenuCollapsed ? 'ml-[100px]' : 'ml-[310px]'
      )}
    >
      {children}
    </div>
  )
}
