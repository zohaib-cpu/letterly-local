import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createAdminCourse>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createAdminCourse>>>

export function useCreateAdminCourse(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_ADMIN_COURSE],
    mutationFn: async (params: Params) => api.createAdminCourse(...params),
    ...options
  })
}
