import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAdminUserPassword>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateAdminUserPassword>>>

export function useUpdateAdminUserPassword(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ADMIN_USER_PASSWORD],
    mutationFn: async (params: Params) => await api.updateAdminUserPassword(...params),
    ...options
  })
}
