import React, { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'

import MenuDropdownElements from 'components/common/side-menu/partials/menu-dropdown-elements'
import { Button } from 'components/ui/button'
import { Separator } from 'components/ui/separator'
import { Popover, PopoverContent, PopoverTrigger } from 'components/ui/popover'
import { Spinner } from 'components/common/spinner/spinner'

import { MenuElementProps } from '../types'
import { useMenuContext } from '@/components/pages/shared/shared-scope-layout/partials/menu-provider'
import { cn } from '@/utils/cn'

export default function MenuElements(props: { data: MenuElementProps[] }) {
  const { data } = props
  const { isMenuCollapsed } = useMenuContext()

  return (
    <div className="w-full">
      {data.map((el, index) => (
        <React.Fragment key={el.id}>
          <MenuElement {...el} isCollapsed={isMenuCollapsed} />
          {/* Only show separator if not the last item */}
          {index < data.length - 1 && (
            <div className={cn('flex justify-center', isMenuCollapsed ? 'my-1' : 'my-0')}>
              <Separator variant="menu" />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

const MenuElement = (props: MenuElementProps & { isCollapsed: boolean }) => {
  const { icon, href, id, label, dropdownElement, isCollapsed } = props
  const menuElementHref = href ?? '#'
  const router = useRouter()
  const pathname = usePathname()
  const { isMobile, isMobileMenuVisible, toggleMobileMenu } = useMenuContext()

  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null)
  const [isNavigating, setIsNavigating] = useState(false)

  // Check if this menu item is active based on current pathname
  const isActive = href && href !== '#' && pathname.includes(href)

  const handleNavigation = async () => {
    if (menuElementHref === '#') return

    setIsNavigating(true)

    // Close mobile menu immediately on mobile
    if (isMobile && isMobileMenuVisible) {
      toggleMobileMenu()
    }

    try {
      await router.push(menuElementHref)
    } catch (error) {
      console.error('Navigation error:', error)
    } finally {
      // Clear spinner after a short delay to ensure page transition is visible
      setTimeout(() => {
        setIsNavigating(false)
      }, 500)
    }
  }

  const handleMouseEnter = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout)
      setHoverTimeout(null)
    }
    const timeout = setTimeout(() => {
      setIsPopoverOpen(true)
    }, 150)
    setHoverTimeout(timeout)
  }

  const handleMouseLeave = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout)
      setHoverTimeout(null)
    }
    const timeout = setTimeout(() => {
      setIsPopoverOpen(false)
    }, 150)
    setHoverTimeout(timeout)
  }

  useEffect(() => {
    return () => {
      if (hoverTimeout) {
        clearTimeout(hoverTimeout)
      }
    }
  }, [hoverTimeout])

  if (dropdownElement) {
    return (
      <MenuDropdownElements
        {...props}
        key={id}
        id={id}
        label={label}
        icon={icon}
        dropdownElement={dropdownElement}
        href={menuElementHref}
        isCollapsed={isCollapsed}
      />
    )
  }

  if (isCollapsed) {
    return (
      <div
        className="w-full flex justify-center py-1 lg:py-1.5"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
          <PopoverTrigger asChild>
            <Button
              key={id}
              variant="ghost"
              size="icon"
              className={cn(
                'h-10 w-10 lg:h-12 lg:w-12 p-0 rounded-lg lg:rounded-xl hover:bg-blue-100 border border-transparent hover:border-blue-300',
                'flex items-center justify-center transition-all duration-200 ease-in-out',
                'hover:scale-105 hover:shadow-md text-base lg:text-lg hover:text-blue-800',
                isActive && 'bg-blue-100 border-blue-300 text-blue-800 shadow-md'
              )}
              onClick={handleNavigation}
              disabled={isNavigating}
            >
              {isNavigating ? <Spinner size={16} /> : icon}
            </Button>
          </PopoverTrigger>

          <PopoverContent
            side="right"
            sideOffset={8}
            className="w-auto p-0 shadow-xl border-0 rounded-lg lg:rounded-xl"
            onMouseEnter={() => {
              if (hoverTimeout) {
                clearTimeout(hoverTimeout)
                setHoverTimeout(null)
              }
              setIsPopoverOpen(true)
            }}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className={cn(
                'font-medium text-sm lg:text-base text-gray-900 px-3 py-2 rounded-lg lg:rounded-xl hover:bg-blue-100 hover:text-blue-800 transition-colors duration-200 cursor-pointer flex items-center gap-2',
                isActive && 'bg-blue-100 text-blue-800'
              )}
              onClick={handleNavigation}
            >
              {isNavigating ? <Spinner size={14} /> : null}
              {label}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    )
  }

  return (
    <Button
      key={id}
      variant="nav"
      size="nav"
      className={cn(isActive && 'bg-blue-100 border-blue-300 text-blue-800 shadow-md')}
      onClick={handleNavigation}
      disabled={isNavigating}
    >
      <div className="mr-2">{isNavigating ? <Spinner size={16} /> : icon}</div>
      <div>{label}</div>
    </Button>
  )
}
