import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateRubricName>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateRubricName>>>

export function useUpdateRubricName(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_RUBRIC_NAME],
    mutationFn: async (params: Params) => api.updateRubricName(...params),
    ...options
  })
}
