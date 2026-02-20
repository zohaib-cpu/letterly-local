import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from '@/services/api'
import { MUTATION_KEY } from '@/data/tanstack-key'

type Params = Parameters<typeof api.setPasswordExpiredAdminOrganizationUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.setPasswordExpiredAdminOrganizationUser>>
>

export function useSetPasswordExpiredAdminOrganization(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.SET_PASSWORD_EXPIRED_ADMIN_ORGANIZATION_USER],
    mutationFn: async (params: Params) => api.setPasswordExpiredAdminOrganizationUser(...params),
    ...options
  })
}
