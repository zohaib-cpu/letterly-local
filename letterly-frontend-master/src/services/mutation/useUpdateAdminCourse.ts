import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAdminCourse>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateAdminCourse>>>

export function useUpdateAdminCourse(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ADMIN_COURSE],
    mutationFn: async (params: Params) => api.updateAdminCourse(...params),
    ...options
  })
}
