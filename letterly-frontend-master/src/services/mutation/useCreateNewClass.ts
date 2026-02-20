import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createNewClass>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createNewClass>>>

export function useCreateNewClass(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_NEW_CLASS],
    mutationFn: async (params: Params) => api.createNewClass(...params),
    ...options
  })
}
