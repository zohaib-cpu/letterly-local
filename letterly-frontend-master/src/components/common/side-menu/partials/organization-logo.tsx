'use client'

import { useEffect, useState } from 'react'
import { getOrganizationConfiguration } from '@/lib/api'
import { ClientLogoWrapper } from './client-logo-wrapper'
import { createDocumentUrl } from '@/utils/create-document-url'
import { useOrganization } from '@/hooks/useOrganization'

interface OrganizationLogoProps {
  params: {
    organization?: string
  }
}

export const OrganizationLogo = ({ params }: OrganizationLogoProps) => {
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined)
  const [isLoading, setIsLoading] = useState(true)
  const { organization } = useOrganization()

  // Use the organization from useOrganization hook as fallback if params.organization is undefined
  const organizationId = params.organization || organization

  useEffect(() => {
    const fetchOrganizationLogo = async () => {
      try {
        if (!organizationId) {
          setIsLoading(false)
          return
        }
        const config = await getOrganizationConfiguration(organizationId)
        const logo = config.data?.logo

        const logoUrl =
          logo && typeof logo === 'object' && 'id' in logo
            ? createDocumentUrl(organizationId, logo.id)
            : undefined

        setImageUrl(logoUrl)
      } catch (error) {
        console.error('Error fetching organization data:', error)
        // Fallback to default logo on error
        setImageUrl(undefined)
      } finally {
        setIsLoading(false)
      }
    }

    fetchOrganizationLogo()
  }, [organizationId])

  // Show loading state or default logo while fetching
  if (isLoading) {
    return <ClientLogoWrapper />
  }

  return <ClientLogoWrapper imageUrl={imageUrl} />
}
