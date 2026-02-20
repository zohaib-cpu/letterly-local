'use server'

import { revalidateTag } from 'next/cache'

export async function revalidateOrganizationConfiguration(organization: string) {
  revalidateTag(`organization-configuration-${organization}`)
}
