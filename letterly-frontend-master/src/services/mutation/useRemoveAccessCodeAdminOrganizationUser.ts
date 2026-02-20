import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.removeAccessCodeAdminOrganizationUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.removeAccessCodeAdminOrganizationUser>>
>

export function useRemoveAccessCodeAdminOrganizationUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.REMOVE_ACCESS_CODE_ADMIN_ORGANIZATION_USER],
    mutationFn: async (params: Params) => api.removeAccessCodeAdminOrganizationUser(...params),
    ...options
  })
}
