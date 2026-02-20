import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.submissionPublishingDenied>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.submissionPublishingDenied>>
>

export function useSubmissionPublishingDenied(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.SUBMISSION_PUBLISHING_DENIED],
    mutationFn: async (params: Params) => api.submissionPublishingDenied(...params),
    ...options
  })
}
