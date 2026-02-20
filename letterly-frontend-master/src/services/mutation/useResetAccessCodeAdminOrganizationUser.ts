import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.resetAccessCodeAdminOrganizationUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.resetAccessCodeAdminOrganizationUser>>
>

export function useResetAccessCodeAdminOrganizationUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.RESET_ACCESS_CODE_ADMIN_ORGANIZATION_USER],
    mutationFn: async (params: Params) => api.resetAccessCodeAdminOrganizationUser(...params),
    ...options
  })
}
