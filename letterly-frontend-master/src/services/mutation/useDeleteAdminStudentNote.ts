import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.deleteAdminStudentNote>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.deleteAdminStudentNote>>>

export function useDeleteAdminStudentNote(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.DELETE_STUDENT_NOTE],
    mutationFn: async (params: Params) => api.deleteAdminStudentNote(...params),
    ...options
  })
}
