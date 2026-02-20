import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.deleteRubricType>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.deleteRubricType>>>

export function useDeleteRubricType(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.DELETE_RUBRIC_TYPE],
    mutationFn: async (params: Params) => api.deleteRubricType(...params),
    ...options
  })
}
