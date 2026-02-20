import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.removeAdminStudentEnrollmentClass>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.removeAdminStudentEnrollmentClass>>
>

export function useRemoveAdminStudentEnrollmentClass(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.REMOVE_ADMIN_STUDENT_ENROLLMENT_CLASS],
    mutationFn: async (params: Params) => api.removeAdminStudentEnrollmentClass(...params),
    ...options
  })
}
