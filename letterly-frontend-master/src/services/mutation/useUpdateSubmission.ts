import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateSubmission>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateSubmission>>>

export function useUpdateSubmission(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_SUBMISSION],
    mutationFn: async (params: Params) => api.updateSubmission(...params),
    ...options
  })
}
