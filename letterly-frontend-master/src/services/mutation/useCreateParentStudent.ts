import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createParentStudent>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createParentStudent>>>

export function useCreateParentStudent(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_STUDENT],
    mutationFn: async (params: Params) => api.createParentStudent(...params),
    ...options
  })
}
