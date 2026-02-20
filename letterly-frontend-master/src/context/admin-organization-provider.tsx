'use client'

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Option } from '../components/common/form/components/form-select'
import { Routes } from '../data/routes'
import { useOrganization } from '../hooks/useOrganization'
import { UseQueryResult } from '@tanstack/react-query'
import { LetterlyAdministratorOrganizationsModel } from '@/services/models/LetterlyAdministratorOrganizationsModel'
import { useLetterlyAdministratorOrganizations } from '@/services/query/useLetterlyAdministratorOrganizations'

interface AdminOrganizationContextType {
  selectedOrganization: Option<string> | undefined
  setSelectedOrganization: (organization: Option<string> | undefined) => void
  handleOrganizationSelect: (
    organization: Option<string>,
    shouldNavigate?: boolean
  ) => Promise<void> | void
  clearOrganization: (shouldNavigate?: boolean) => void
  isNavigating: boolean
  organizationsData: UseQueryResult<LetterlyAdministratorOrganizationsModel, unknown>
}

const AdminOrganizationContext = createContext<AdminOrganizationContextType | undefined>(undefined)

interface AdminOrganizationProviderProps {
  children: React.ReactNode
  onOrganizationChange?: (organization: Option<string> | undefined) => void
  baseAdminPath?: string
}

export const AdminOrganizationControlProvider: React.FC<AdminOrganizationProviderProps> = ({
  children,
  onOrganizationChange,
  baseAdminPath = Routes.LETTERLY_ADMINISTRATOR_DASHBOARD
}) => {
  const organizationsData = useLetterlyAdministratorOrganizations([])
  const { organization: paramOrganization } = useOrganization()

  const filteredOrganization = organizationsData.data?.organizationOptions.filter(
    (el) => el.value === paramOrganization
  )
  const currentOrganization = filteredOrganization ? filteredOrganization[0] : undefined

  const router = useRouter()
  const [selectedOrganization, setSelectedOrganization] = useState<Option<string> | undefined>(
    currentOrganization
  )
  const [isNavigating, setIsNavigating] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    if (pathname === baseAdminPath) {
      setSelectedOrganization(undefined)
    } else if (organizationsData.isSuccess) {
      setSelectedOrganization(currentOrganization)
    }
  }, [pathname, baseAdminPath, organizationsData.isSuccess])

  const handleOrganizationSelect = useCallback(
    async (organization: Option<string>, shouldNavigate = true) => {
      try {
        if (shouldNavigate) {
          setIsNavigating(true)

          const organizationPath = organization.value
          const newUrl = `${baseAdminPath}/${organizationPath}`
          await router.push(newUrl)
        }

        setSelectedOrganization(organization)
        onOrganizationChange?.(organization)
      } catch (error) {
        console.error('Navigation error:', error)
      } finally {
        setIsNavigating(false)
      }
    },
    [onOrganizationChange, router, baseAdminPath]
  )

  const clearOrganization = useCallback(
    async (shouldNavigate = true) => {
      try {
        if (shouldNavigate) {
          setIsNavigating(true)
          await router.push(baseAdminPath)
        }

        setSelectedOrganization(undefined)
        onOrganizationChange?.(undefined)
      } catch (error) {
        console.error('Navigation error:', error)
      } finally {
        setIsNavigating(false)
      }
    },
    [onOrganizationChange, router, baseAdminPath]
  )

  const value = {
    selectedOrganization,
    setSelectedOrganization,
    handleOrganizationSelect,
    clearOrganization,
    isNavigating,
    organizationsData
  }

  return (
    <AdminOrganizationContext.Provider value={value}>{children}</AdminOrganizationContext.Provider>
  )
}

export const useAdminOrganizationControl = () => {
  const context = useContext(AdminOrganizationContext)
  if (context === undefined) {
    throw new Error(
      'useAdminOrganizationControl must be used within an AdminOrganizationControlProvider'
    )
  }
  return {
    ...context,
    handleOrganizationSelect: (org: Option<string>) => context.handleOrganizationSelect(org, true),
    clearOrganization: () => context.clearOrganization(true)
  }
}
