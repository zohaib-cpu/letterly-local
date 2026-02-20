import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAdminProgram>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateAdminProgram>>>

export function useUpdateAdminProgram(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ADMIN_PROGRAM],
    mutationFn: async (params: Params) => api.updateAdminProgram(...params),
    ...options
  })
}
