import { ConfigurationGlobalDto } from '@/services/LetterlyApi'
import { serverApi } from '../serverApiClient'
import { cache } from 'react'

// Server-side version using serverApi (for server components)
const getOrganizationConfigurationServer = cache(async (organization: string) => {
  return serverApi.get<ConfigurationGlobalDto>(`/${organization}/configuration`, '', {
    cache: 'force-cache',
    next: {
      tags: ['organization-configuration', `organization-configuration-${organization}`]
    }
  })
})

// Client-side version using fetch to /api routes (for client components)
const getOrganizationConfigurationClient = async (organization: string) => {
  const apiPath = `/api/${organization}/configuration`

  try {
    const response = await fetch(apiPath, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch organization configuration: ${response.status}`)
    }

    const data = await response.json()

    return {
      data: data as ConfigurationGlobalDto,
      error: null
    }
  } catch (error) {
    return {
      data: null,
      error: {
        status: 500,
        message: error instanceof Error ? error.message : 'Unknown error',
        isNotFound: false,
        isUnauthorized: false
      }
    }
  }
}

// Auto-detect context and use appropriate version
export const getOrganizationConfiguration = async (organization: string) => {
  // Check if we're in a server context
  if (typeof window === 'undefined') {
    // Server-side: use serverApi
    return getOrganizationConfigurationServer(organization)
  } else {
    // Client-side: use fetch to /api routes
    return getOrganizationConfigurationClient(organization)
  }
}
