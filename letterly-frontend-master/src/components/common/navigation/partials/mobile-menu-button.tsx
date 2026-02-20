'use client'

import React from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useMenuContext } from '@/components/pages/shared/shared-scope-layout/partials/menu-provider'

export const MobileMenuButton: React.FC = () => {
  const { isMobile, isMobileMenuVisible, toggleMobileMenu } = useMenuContext()

  // Only show on mobile
  if (!isMobile) {
    return null
  }

  const handleClick = () => {
    toggleMobileMenu()
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      className="lg:hidden text-white hover:bg-white/10 h-10 w-10 z-50 relative"
      aria-label={isMobileMenuVisible ? 'Close menu' : 'Open menu'}
    >
      {isMobileMenuVisible ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
    </Button>
  )
}
