import React, { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from 'components/ui/accordion'
import { Separator } from 'components/ui/separator'
import { Button } from 'components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from 'components/ui/popover'
import { Spinner } from 'components/common/spinner/spinner'

import { MenuDropdownElementProps, MenuElementProps } from '../types'
import { useMenuContext } from '@/components/pages/shared/shared-scope-layout/partials/menu-provider'
import { cn } from '@/utils/cn'

export default function MenuDropdownElements(
  props: Omit<MenuElementProps, 'dropdownElement'> & {
    dropdownElement: MenuDropdownElementProps[]
    isCollapsed?: boolean
  }
) {
  const { dropdownElement, label, icon, metadata, isCollapsed } = props

  const [dataLoaded, setDataLoaded] = useState(false)
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null)

  const handleInteraction = () => {
    if (!dataLoaded && metadata?.onInteraction) {
      metadata.onInteraction()
      setDataLoaded(true)
    }
  }

  const handleMouseEnter = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout)
      setHoverTimeout(null)
    }
    handleInteraction()
    setIsPopoverOpen(true)
  }

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => {
      setIsPopoverOpen(false)
    }, 150) // Small delay to allow moving between trigger and popover
    setHoverTimeout(timeout)
  }

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeout) {
        clearTimeout(hoverTimeout)
      }
    }
  }, [hoverTimeout])

  // Collapsed version with popover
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
              variant="ghost"
              size="icon"
              className={cn(
                'h-10 w-10 lg:h-12 lg:w-12 p-0 rounded-lg lg:rounded-xl hover:bg-blue-100 border border-transparent hover:border-blue-300',
                'flex items-center justify-center transition-all duration-200 ease-in-out',
                'hover:scale-105 hover:shadow-md text-base lg:text-lg hover:text-blue-800'
              )}
              onClick={handleInteraction}
            >
              {icon}
            </Button>
          </PopoverTrigger>

          <PopoverContent
            side="right"
            sideOffset={8}
            className="w-64 lg:w-72 p-3 lg:p-5 shadow-xl border-0 rounded-lg lg:rounded-xl"
            onMouseEnter={() => {
              if (hoverTimeout) {
                clearTimeout(hoverTimeout)
                setHoverTimeout(null)
              }
              setIsPopoverOpen(true)
            }}
            onMouseLeave={handleMouseLeave}
          >
            <div className="space-y-2">
              <h4 className="font-semibold text-base text-gray-900 mb-4 pb-2 border-b border-gray-200">
                {label}
              </h4>
              {dropdownElement.map((el, index) => (
                <DropdownElement key={el.id ?? `dropdown-element-${index}`} {...el} />
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    )
  }

  // Expanded version with accordion
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="item-1">
        <AccordionTrigger
          className="text-gray-900 text-base px-4 py-6 hover:font-bold hover:bg-gray-100 rounded-lg"
          onClick={handleInteraction}
          onMouseEnter={handleInteraction}
        >
          <div className="flex flex-row items-center text-left">
            <div className="mr-2">{icon}</div>
            <div>{label}</div>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <>
            <div className="flex justify-center">
              <Separator variant="menu" />
            </div>
            <div className="ml-5 pl-3 my-3 space-y-3 border-l-[1px] border-l-secondary-100">
              {dropdownElement.map((el, index) => {
                return <DropdownElement key={el.id ?? `dropdown-element-${index}`} {...el} />
              })}
            </div>
          </>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

const DropdownElement = (props: MenuDropdownElementProps) => {
  const { label, href, description, component } = props
  const router = useRouter()
  const pathname = usePathname()
  const { isMobile, isMobileMenuVisible, toggleMobileMenu } = useMenuContext()
  const [isNavigating, setIsNavigating] = useState(false)

  // Check if this dropdown item is active based on current pathname
  const isActive = href && href !== '#' && pathname?.includes(href)

  const handleNavigation = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (!href || href === '#') return

    setIsNavigating(true)

    // Close mobile menu immediately on mobile
    if (isMobile && isMobileMenuVisible) {
      toggleMobileMenu()
    }

    try {
      await router.push(href)
    } catch (error) {
      console.error('Navigation error:', error)
    } finally {
      // Clear spinner after a short delay to ensure page transition is visible
      setTimeout(() => {
        setIsNavigating(false)
      }, 500)
    }
  }

  return (
    <div className="relative">
      {component ? (
        component
      ) : (
        <div
          onClick={handleNavigation}
          className={cn(
            'group flex flex-col font-medium text-gray-900 text-sm px-3 py-2.5 rounded-lg cursor-pointer',
            'hover:bg-blue-100 hover:text-blue-800 transition-all duration-200 ease-in-out',
            'hover:shadow-md border border-white hover:border-blue-300',
            isActive && 'bg-blue-100 border-blue-300 text-blue-800 shadow-md'
          )}
        >
          <div className="flex items-center gap-2">
            {isNavigating && <Spinner size={12} />}
            <span className="font-medium">{label}</span>
          </div>
          {description && (
            <span
              className={cn(
                'text-gray-500 group-hover:text-blue-600 font-normal text-xs mt-0.5 transition-colors duration-200',
                isActive && 'text-blue-600'
              )}
            >
              {description}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
