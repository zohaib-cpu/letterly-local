import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createRubricName>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createRubricName>>>

export function useCreateRubricName(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_RUBRIC_NAME],
    mutationFn: async (params: Params) => api.createRubricName(...params),
    ...options
  })
}
