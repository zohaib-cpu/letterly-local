import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createAdminStudentRelationship>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createAdminStudentRelationship>>
>

export function useCreateAdminStudentRelationship(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_ADMIN_STUDENT_RELATIONSHIP],
    mutationFn: async (params: Params) => api.createAdminStudentRelationship(...params),
    ...options
  })
}
