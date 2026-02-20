import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateRubricType>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateRubricType>>>

export function useUpdateRubricType(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_RUBRIC_TYPE],
    mutationFn: async (params: Params) => api.updateRubricType(...params),
    ...options
  })
}
