import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.assignmentReset>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.assignmentReset>>>

export function useAssignmentReset(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.ASSIGNMENT_RESET],
    mutationFn: async (params: Params) => api.assignmentReset(...params),
    ...options
  })
}
