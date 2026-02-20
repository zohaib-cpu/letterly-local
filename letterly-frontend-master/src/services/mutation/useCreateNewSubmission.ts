import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createNewSubmission>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createNewSubmission>>>

export function useCreateNewSubmission(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_NEW_SUBMISSION],
    mutationFn: async (params: Params) => api.createNewSubmission(...params),
    ...options
  })
}
