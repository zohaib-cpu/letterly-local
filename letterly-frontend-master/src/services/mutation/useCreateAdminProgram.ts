import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createAdminProgram>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createAdminProgram>>>

export function useCreateAdminProgram(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_ADMIN_PROGRAM],
    mutationFn: async (params: Params) => api.createAdminProgram(...params),
    ...options
  })
}
