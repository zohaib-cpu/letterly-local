import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.setEnabledAdminOrganizationUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.setEnabledAdminOrganizationUser>>
>

export function useSetEnabledAdminOrganizationUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.SET_ENABLED_ADMIN_ORGANIZATION_USER],
    mutationFn: async (params: Params) => api.setEnabledAdminOrganizationUser(...params),
    ...options
  })
}
