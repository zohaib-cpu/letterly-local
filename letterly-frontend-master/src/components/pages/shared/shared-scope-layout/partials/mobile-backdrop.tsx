'use client'

import React from 'react'
import { useMenuContext } from './menu-provider'
import { cn } from '@/utils/cn'

export const MobileBackdrop: React.FC = () => {
  const { isMobile, isMobileMenuVisible, toggleMobileMenu } = useMenuContext()

  // Only show on mobile
  if (!isMobile) {
    return null
  }

  return (
    <div
      className={cn(
        'fixed inset-0 bg-black/50 z-30 transition-opacity duration-300 ease-in-out',
        'lg:hidden', // Only show on mobile
        isMobileMenuVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
      onClick={toggleMobileMenu}
      aria-label="Close menu"
    />
  )
}
