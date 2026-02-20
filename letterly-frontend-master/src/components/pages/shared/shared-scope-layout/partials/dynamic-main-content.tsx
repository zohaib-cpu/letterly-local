'use client'

import React from 'react'
import { useMenuContext } from './menu-provider'
import { cn } from '@/utils/cn'

interface DynamicMainContentProps {
  children: React.ReactNode
}

export const DynamicMainContent: React.FC<DynamicMainContentProps> = ({ children }) => {
  const { isMenuCollapsed, isMobile } = useMenuContext()

  return (
    <main
      className={cn(
        'flex-1 py-8 lg:py-10 overflow-x-hidden transition-all duration-300 ease-in-out',
        // On mobile, no margin shifts since menu overlays. On desktop, adjust left margin based on menu state
        isMobile
          ? 'px-4 lg:px-8' // Mobile: no margin shifts, menu overlays
          : isMenuCollapsed
            ? 'ml-[100px] px-4 lg:px-8' // Desktop collapsed: 80px + 10px + 10px padding
            : 'ml-[310px] px-4 lg:px-8' // Desktop expanded: 290px + 10px + 10px padding
      )}
    >
      {children}
    </main>
  )
}
