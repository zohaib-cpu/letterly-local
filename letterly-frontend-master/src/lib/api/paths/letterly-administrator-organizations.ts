import { OrganizationDto } from '@/services/LetterlyApi'
import { ApiResponse } from '../serverApiClient'
import { getSession } from '@/lib/auth'
import { createCachedFetch } from '../cache'

export async function getLetterlyAdministratorOrganizations(
  id: string
): Promise<ApiResponse<OrganizationDto>> {
  const session = await getSession()

  if (!session?.accessToken) {
    return {
      data: null,
      error: {
        status: 401,
        message: 'Unauthorized',
        isUnauthorized: true,
        isNotFound: false
      }
    }
  }

  const cachedFetch = createCachedFetch<OrganizationDto, [string]>(
    (_token: string, orgId: string) => `/letterly-administrator/organizations/${orgId}`,
    {
      tags: (_token: string, orgId: string) => [`organization-${orgId}`]
    }
  )

  return cachedFetch(session.accessToken, id)
}
