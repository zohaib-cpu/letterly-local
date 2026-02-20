import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '@/data/tanstack-key'

type Params = Parameters<typeof api.forceLogoutAdminOrganizationUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.forceLogoutAdminOrganizationUser>>
>

export function useForceLogoutAdminOrganizationUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.FORCE_LOGOUT_ADMIN_ORGANIZATION_USER],
    mutationFn: async (params: Params) => api.forceLogoutAdminOrganizationUser(...params),
    ...options
  })
}
