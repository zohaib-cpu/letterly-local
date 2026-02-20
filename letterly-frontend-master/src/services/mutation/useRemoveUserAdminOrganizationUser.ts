import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.removeAdminOrganizationUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.removeAdminOrganizationUser>>
>

export function useRemoveUserAdminOrganizationUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.REMOVE_USER_ADMIN_ORGANIZATION_USER],
    mutationFn: async (params: Params) => api.removeAdminOrganizationUser(...params),
    ...options
  })
}
