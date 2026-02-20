'use client'

import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Option } from '../components/common/form/components/form-select'
import { Routes } from '../data/routes'
import { useOrganization } from '../hooks/useOrganization'
import { useParentChildDetails } from '../hooks/useParentChildDetails'
import { URL_PARAMS } from '../data/url-params'
import { useParentChildren } from '../services/query/useParentChildren'
import { normalizeString } from '../utils/normalize-string'
interface ParentChildrenContextType {
  selectedChild: Option | undefined
  setSelectedChild: (organization: Option | undefined) => void
  handleChildSelect: (organization: Option, shouldNavigate?: boolean) => Promise<void> | void
  clearChildren: (shouldNavigate?: boolean) => void
  isNavigating: boolean
}

const ParentChildrenContext = createContext<ParentChildrenContextType | undefined>(undefined)

interface ParentChildrenProviderProps {
  children: React.ReactNode
  onChildChange?: (organization: Option | undefined) => void
  baseParentPath: string
}

export const ParentChildrenControlProvider: React.FC<ParentChildrenProviderProps> = ({
  children,
  onChildChange,
  baseParentPath
}) => {
  const { organization } = useOrganization()
  const { studentId } = useParentChildDetails()
  const router = useRouter()
  const [selectedChild, setSelectedChild] = useState<Option | undefined>(undefined)
  const [isNavigating, setIsNavigating] = useState(false)
  const searchParams = useSearchParams()
  const hasInitialized = useRef(false)
  const pathname = usePathname()

  const { data: childrenData } = useParentChildren([
    organization,
    {
      includePendingRelations: true
    }
  ])

  useEffect(() => {
    if (
      (pathname === baseParentPath ||
        pathname === `${baseParentPath}${Routes.CURRENT_SCOPE_PROFILE}`) &&
      selectedChild
    ) {
      setSelectedChild(undefined)
      onChildChange?.(undefined)
      hasInitialized.current = false
    }
  }, [pathname, baseParentPath, selectedChild, onChildChange])

  useEffect(() => {
    if (studentId && childrenData?.organizationOptions && !hasInitialized.current) {
      const matchingChild = childrenData.organizationOptions.find(
        (child) => child.value.toString() === studentId
      )

      if (matchingChild) {
        setSelectedChild(matchingChild)
      } else {
        clearChildren(true)
      }
      hasInitialized.current = true
    }

    if (!studentId) {
      hasInitialized.current = false
    }
  }, [studentId, childrenData, selectedChild])

  const handleChildSelect = useCallback(
    async (child: Option, shouldNavigate = true) => {
      try {
        if (shouldNavigate) {
          setIsNavigating(true)
          const childPath = normalizeString(child.label)
          const newUrl = `${baseParentPath}/${childPath}.${child.value}`

          await router.push(newUrl)
        }

        setSelectedChild(child)
        onChildChange?.(child)
      } catch (error) {
        console.error('Navigation error:', error)
      } finally {
        setIsNavigating(false)
      }
    },
    [onChildChange, router, baseParentPath]
  )

  const clearChildren = useCallback(
    async (shouldNavigate = true) => {
      try {
        if (shouldNavigate) {
          setIsNavigating(true)
          const params = new URLSearchParams(searchParams)
          params.delete(URL_PARAMS.STUDENT_ID)
          const queryString = params.toString()
          const newUrl = `${baseParentPath}${queryString ? `?${queryString}` : ''}`

          await router.push(newUrl)
        }

        setSelectedChild(undefined)
        onChildChange?.(undefined)
      } catch (error) {
        console.error('Navigation error:', error)
      } finally {
        setIsNavigating(false)
      }
    },
    [onChildChange, router, baseParentPath, searchParams]
  )

  const value = {
    selectedChild,
    setSelectedChild,
    handleChildSelect,
    clearChildren,
    isNavigating
  }

  return <ParentChildrenContext.Provider value={value}>{children}</ParentChildrenContext.Provider>
}

export const useParentChildrenControl = (enableNavigation = true) => {
  const context = useContext(ParentChildrenContext)
  if (context === undefined) {
    throw new Error('useParentChildrenControl must be used within an ParentChildrenControlProvider')
  }
  return {
    ...context,
    handleChildSelect: (org: Option) => context.handleChildSelect(org, enableNavigation),
    clearChildren: () => context.clearChildren(enableNavigation)
  }
}
