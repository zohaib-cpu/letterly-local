import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createAssignmentLinkDocument>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createAssignmentLinkDocument>>
>

export function useCreateAssignmentLinkDocument(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_ASSIGNMENT_LINK_DOCUMENT],
    mutationFn: async (params: Params) => api.createAssignmentLinkDocument(...params),
    ...options
  })
}
