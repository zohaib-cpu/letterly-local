import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '@/data/tanstack-key'

type Params = Parameters<typeof api.resetPasswordAdminOrganizationUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.resetPasswordAdminOrganizationUser>>
>

export function useResetPasswordAdminOrganizationUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.RESET_PASSWORD_ADMIN_ORGANIZATION_USER],
    mutationFn: async (params: Params) => api.resetPasswordAdminOrganizationUser(...params),
    ...options
  })
}
