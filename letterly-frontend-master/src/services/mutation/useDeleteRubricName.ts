import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.deleteRubricName>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.deleteRubricName>>>

export function useDeleteRubricName(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.DELETE_RUBRIC_NAME],
    mutationFn: async (params: Params) => api.deleteRubricName(...params),
    ...options
  })
}
