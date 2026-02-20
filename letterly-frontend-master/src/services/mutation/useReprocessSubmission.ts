import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.reprocessSubmission>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.reprocessSubmission>>>

export function useReprocessSubmission(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.REPROCESS_SUBMISSION],
    mutationFn: async (params: Params) => api.reprocessSubmission(...params),
    ...options
  })
}
