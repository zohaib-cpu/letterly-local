import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAdminOrganizationUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.updateAdminOrganizationUser>>
>

export function useUpdateAdminOrganizationUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ADMIN_ORGANIZATION_USER],
    mutationFn: async (params: Params) => api.updateAdminOrganizationUser(...params),
    ...options
  })
}
