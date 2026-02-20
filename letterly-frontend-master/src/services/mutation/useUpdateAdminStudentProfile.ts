import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAdminStudentProfile>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.updateAdminStudentProfile>>
>

export function useUpdateAdminStudentProfile(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_STUDENT_PROFILE],
    mutationFn: async (params: Params) => api.updateAdminStudentProfile(...params),
    ...options
  })
}
