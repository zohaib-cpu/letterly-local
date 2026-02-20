import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAdminCoach>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateAdminCoach>>>

export function useUpdateAdminCoach(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ADMIN_COACH],
    mutationFn: async (params: Params) => api.updateAdminCoach(...params),
    ...options
  })
}
