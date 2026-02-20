import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createAdminStudentEnrollmentClass>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createAdminStudentEnrollmentClass>>
>

export function useCreateAdminStudentEnrollmentClass(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_ADMIN_STUDENT_ENROLLMENT_CLASS],
    mutationFn: async (params: Params) => api.createAdminStudentEnrollmentClass(...params),
    ...options
  })
}
