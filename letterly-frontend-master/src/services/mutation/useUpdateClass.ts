import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateClass>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateClass>>>

export function useUpdateClass(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_CLASS],
    mutationFn: async (params: Params) => api.updateClass(...params),
    ...options
  })
}
