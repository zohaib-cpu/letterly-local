import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAdminUserGuardian>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateAdminUserGuardian>>>

export function useUpdateAdminUserGuardian(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ADMIN_USER_GUARDIAN],
    mutationFn: async (params: Params) => api.updateAdminUserGuardian(...params),
    ...options
  })
}
