import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createAdminStudentNote>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createAdminStudentNote>>>

export function useCreateAdminStudentNote(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_STUDENT_NOTE],
    mutationFn: async (params: Params) => api.createAdminStudentNote(...params),
    ...options
  })
}
