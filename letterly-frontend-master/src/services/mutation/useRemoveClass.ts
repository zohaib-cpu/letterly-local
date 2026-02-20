import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.removeClass>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.removeClass>>>

export function useRemoveClass(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.REMOVE_CLASS],
    mutationFn: async (params: Params) => api.removeClass(...params),
    ...options
  })
}
