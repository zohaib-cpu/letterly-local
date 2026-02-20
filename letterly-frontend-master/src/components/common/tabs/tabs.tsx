'use client'

import React from 'react'
import {
  Tabs as ShadcnTabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  TabsTriggerProps
} from '@/components/ui/tabs'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'
import { useTabsScroll } from './hooks/useTabsScroll'
import { useTabs } from './hooks/useTabs'
import { useFormContext } from 'react-hook-form'

// should be moved to types.ts - but too many files at the moment to update
export type TabProps = {
  id: string
  label: React.ReactNode
  content: React.ReactNode
  isDisabled?: boolean
  hidden?: boolean
  hasError?: boolean
}

export type TabsProps = {
  tabs: TabProps[]
  className?: string
  tabContentClassName?: string
  variant?: 'default' | 'arrows'
  size?: TabsTriggerProps['size']
  paramName?: string
  paramsToKeep?: string[]
  initialDynamicParamValue?: string
  onTabChange?: (tabId: string) => void
}

export default function Tabs({
  tabs = [],
  className,
  tabContentClassName,
  variant = 'default',
  size,
  paramName,
  paramsToKeep,
  initialDynamicParamValue,
  onTabChange
}: TabsProps) {
  const { activeTab, visibleTabs, handleTabChange } = useTabs({
    tabs,
    ...(paramName ? { paramName } : {}),
    initialDynamicParamValue,
    paramsToKeep
  })

  // Call onTabChange callback when active tab changes
  React.useEffect(() => {
    if (onTabChange) {
      onTabChange(activeTab)
    }
  }, [activeTab, onTabChange])

  // Safely get form context - it might not exist in all contexts
  let formState: any = null
  try {
    const formContext = useFormContext()
    formState = formContext?.formState
  } catch (error) {
    console.error('error', error)
    // Form context not available, continue without it
  }

  const isArrowsVariant = variant === 'arrows'

  const { tabsListRef, canScrollLeft, canScrollRight, needsScrolling, checkScrollability, scroll } =
    useTabsScroll(isArrowsVariant)

  const renderArrowButton = (direction: 'left' | 'right') => (
    <Button
      variant="outlined"
      size="icon"
      title={direction}
      className={cn('w-7 justify-center border-gray-200', direction === 'left' ? 'mr-2' : 'ml-2')}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        scroll(direction)
      }}
      disabled={direction === 'left' ? !canScrollLeft : !canScrollRight}
      onMouseDown={(e) => e.preventDefault()}
    >
      {direction === 'left' ? (
        <ChevronLeft className="h-4 w-4 text-gray-600" />
      ) : (
        <ChevronRight className="h-4 w-4 text-gray-600" />
      )}
    </Button>
  )

  if (!visibleTabs.length) {
    return null
  }

  const requiredTabItemMap = {
    'assignment-details': [
      'assignment_classification',
      'assignment_type',
      'class',
      'class_topic',
      'difficulty_level',
      'due_date',
      'due_date_time',
      'order',
      'title',
      'total_rounds',
      'turn_around_time'
    ],
    'assignment-content': ['description', 'instructions']
  }

  return (
    <ShadcnTabs
      value={activeTab}
      onValueChange={handleTabChange}
      className={cn('overflow-x-hidden', className)}
    >
      {visibleTabs.length > 1 && (
        <div className="relative flex items-center gap-4">
          {isArrowsVariant && needsScrolling && renderArrowButton('left')}
          <div
            ref={tabsListRef}
            className={cn('overflow-x-auto scrollbar-hide flex-grow', {
              'overflow-x-visible': !isArrowsVariant
            })}
            onScroll={isArrowsVariant ? checkScrollability : undefined}
          >
            <TabsList className="inline-flex w-max border border-gray-200">
              {visibleTabs.map((tab) => {
                const isActive = tab.id === activeTab

                // Check for errors - either from form state or from tab.hasError prop
                let hasError = tab.hasError && !isActive

                // If form state is available, also check form errors
                if (formState && formState.errors) {
                  const formHasError = Object.keys(formState.errors).some((key) =>
                    requiredTabItemMap[tab.id as keyof typeof requiredTabItemMap]?.includes(key)
                  )
                  hasError = hasError || (formHasError && !isActive)
                }

                return (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    disabled={tab.isDisabled || false}
                    size={size}
                    className={cn('px-6', {
                      'min-w-fit': isArrowsVariant
                    })}
                  >
                    <span className="flex items-center gap-1">
                      {tab.label}
                      {hasError && <span className="text-primary text-sm">*</span>}
                    </span>
                  </TabsTrigger>
                )
              })}
            </TabsList>
          </div>
          {isArrowsVariant && needsScrolling && renderArrowButton('right')}
        </div>
      )}
      {visibleTabs.map((tab) => (
        <TabsContent key={tab.id} value={tab.id} className={cn(tabContentClassName)} forceMount>
          {tab.content}
        </TabsContent>
      ))}
    </ShadcnTabs>
  )
}
