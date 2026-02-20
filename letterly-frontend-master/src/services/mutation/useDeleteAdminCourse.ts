import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.deleteAdminCourse>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.deleteAdminCourse>>>

export function useDeleteAdminCourse(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.DELETE_ADMIN_COURSE],
    mutationFn: async (params: Params) => api.deleteAdminCourse(...params),
    ...options
  })
}
