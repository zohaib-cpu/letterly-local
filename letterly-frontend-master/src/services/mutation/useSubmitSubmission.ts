import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.submitSubmission>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.submitSubmission>>>

export function useSubmitSubmission(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.SUBMIT_SUBMISSION],
    mutationFn: async (params: Params) => api.submitSubmission(...params),
    ...options
  })
}
