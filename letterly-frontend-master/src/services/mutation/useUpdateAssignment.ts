import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAssignment>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateAssignment>>>

export function useUpdateAssignment(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ASSIGNMENT],
    mutationFn: async (params: Params) => api.updateAssignment(...params),
    ...options
  })
}
