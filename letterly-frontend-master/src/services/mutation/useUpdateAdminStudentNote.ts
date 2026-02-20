import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAdminStudentNote>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateAdminStudentNote>>>

export function useUpdateAdminStudentNote(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_STUDENT_NOTE],
    mutationFn: async (params: Params) => api.updateAdminStudentNote(...params),
    ...options
  })
}
