'use client'

import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from 'components/ui/button'
import { useMenuContext } from '@/components/pages/shared/shared-scope-layout/partials/menu-provider'
import { cn } from '@/utils/cn'

export const MenuCollapseButton: React.FC = () => {
  const { isMenuCollapsed, toggleCollapse } = useMenuContext()

  return (
    <Button
      onClick={toggleCollapse}
      variant="ghost"
      size="icon"
      className={cn(
        'absolute top-4 z-50 h-6 w-6 rounded-full bg-white border border-gray-200 shadow-md',
        'hover:bg-gray-50 hover:shadow-lg transition-all duration-200',
        'flex items-center justify-center p-0'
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
