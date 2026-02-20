import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.assignmentMarkAsComplete>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.assignmentMarkAsComplete>>>

export function useAssignmentMarkAsComplete(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.ASSIGNMENT_MARK_AS_COMPLETE],
    mutationFn: async (params: Params) => api.assignmentMarkAsComplete(...params),
    ...options
  })
}
