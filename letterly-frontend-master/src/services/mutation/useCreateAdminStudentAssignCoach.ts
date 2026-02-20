import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createAdminStudentAssignCoach>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createAdminStudentAssignCoach>>
>

export function useCreateAdminStudentAssignCoach(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.STUDENT_ASSIGN_COACH],
    mutationFn: async (params: Params) => api.createAdminStudentAssignCoach(...params),
    ...options
  })
}
