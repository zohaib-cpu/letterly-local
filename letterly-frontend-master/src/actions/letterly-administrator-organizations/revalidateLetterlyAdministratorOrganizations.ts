'use server'

import { revalidateTag } from 'next/cache'

export async function revalidateLetterlyAdministratorOrganizations(organization: string) {
  revalidateTag(`organization-${organization}`)
}
