import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.studentAssignClassCoach>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.studentAssignClassCoach>>>

export function useCreateAdminStudentAssignClassCoach(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.STUDENT_ASSIGN_CLASS_COACH],
    mutationFn: async (params: Params) => api.studentAssignClassCoach(...params),
    ...options
  })
}
