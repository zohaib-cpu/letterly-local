import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.deleteAdminCoach>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.deleteAdminCoach>>>

export function useDeleteAdminCoach(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.DELETE_ADMIN_COACH],
    mutationFn: async (params: Params) => api.deleteAdminCoach(...params),
    ...options
  })
}
