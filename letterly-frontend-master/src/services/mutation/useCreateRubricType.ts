import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createRubricType>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createRubricType>>>

export function useCreateRubricType(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_RUBRIC_TYPE],
    mutationFn: async (params: Params) => api.createRubricType(...params),
    ...options
  })
}
