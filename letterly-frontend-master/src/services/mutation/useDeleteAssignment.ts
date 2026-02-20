import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.deleteAssignment>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.deleteAssignment>>>

export function useDeleteAssignment(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.DELETE_ASSIGNMENT],
    mutationFn: async (params: Params) => api.deleteAssignment(...params),
    ...options
  })
}
