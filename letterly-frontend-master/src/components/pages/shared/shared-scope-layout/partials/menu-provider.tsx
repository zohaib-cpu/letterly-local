'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { usePathname } from 'next/navigation'

interface MenuContextType {
  isMenuCollapsed: boolean
  toggleCollapse: () => void
  isMobileMenuVisible: boolean
  toggleMobileMenu: () => void
  isMobile: boolean
}

const MenuContext = createContext<MenuContextType | undefined>(undefined)

export const useMenuContext = () => {
  const context = useContext(MenuContext)
  if (context === undefined) {
    throw new Error('useMenu must be used within a MenuProvider')
  }
  return context
}

interface MenuContextProviderProps {
  children: ReactNode
}

export const MenuContextProvider: React.FC<MenuContextProviderProps> = ({ children }) => {
  // Start with expanded state to match SSR
  const [isMenuCollapsed, setIsMenuCollapsed] = useState(false)
  const [isMobileMenuVisible, setIsMobileMenuVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)
  const pathname = usePathname()

  // Close mobile menu when navigating to a new page
  useEffect(() => {
    if (isMobile) {
      setIsMobileMenuVisible(false)
    }
  }, [pathname, isMobile])

  // Set initial collapsed state based on screen size and localStorage
  useEffect(() => {
    const handleResize = () => {
      const isSmallScreen = window.innerWidth < 1024 // lg breakpoint
      const savedCollapsedState = localStorage.getItem('menu-collapsed')

      setIsMobile(isSmallScreen)

      if (isSmallScreen) {
        // Always collapsed on small screens, hidden by default
        setIsMenuCollapsed(true)
        setIsMobileMenuVisible(false)
      } else if (savedCollapsedState !== null) {
        // Use saved state on large screens
        setIsMenuCollapsed(JSON.parse(savedCollapsedState))
        setIsMobileMenuVisible(false) // Desktop menu is always visible
      }
    }

    // Set initial state after hydration
    setIsHydrated(true)
    handleResize()

    // Listen for resize events
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const toggleCollapse = () => {
    const isSmallScreen = window.innerWidth < 1024
    if (isSmallScreen) {
      // Don't allow toggle on small screens - always collapsed
      return
    }

    setIsMenuCollapsed((prev) => {
      const newState = !prev
      localStorage.setItem('menu-collapsed', JSON.stringify(newState))
      return newState
    })
  }

  const toggleMobileMenu = () => {
    const isSmallScreen = window.innerWidth < 1024
    if (isSmallScreen) {
      setIsMobileMenuVisible((prev) => !prev)
    }
  }

  return (
    <MenuContext.Provider
      value={{
        isMenuCollapsed,
        toggleCollapse,
        isMobileMenuVisible,
        toggleMobileMenu,
        isMobile: isHydrated ? isMobile : true // Default to mobile during hydration
      }}
    >
      {children}
    </MenuContext.Provider>
  )
}
