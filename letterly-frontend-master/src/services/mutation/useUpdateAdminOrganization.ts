import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAdminOrganization>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateAdminOrganization>>>

export function useUpdateAdminOrganization(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ADMIN_ORGANIZATION],
    mutationFn: async (params: Params) => api.updateAdminOrganization(...params),
    ...options
  })
}
