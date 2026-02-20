import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateParentStudent>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateParentStudent>>>

export function useUpdateParentStudent(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_PARENT_STUDENT],
    mutationFn: async (params: Params) => api.updateParentStudent(...params),
    ...options
  })
}
