import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createAccessCode>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createAccessCode>>>

export function useCreateAccessCode(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_ACCESS_CODE],
    mutationFn: async (params: Params) => api.createAccessCode(...params),
    ...options
  })
}
