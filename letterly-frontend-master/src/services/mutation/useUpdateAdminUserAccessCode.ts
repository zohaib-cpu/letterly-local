import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAdminUserAccessCode>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.updateAdminUserAccessCode>>
>

export function useUpdateAdminUserAccessCode(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ADMIN_USER_ACCESS_CODE],
    mutationFn: async (params: Params) => await api.updateAdminUserAccessCode(...params),
    ...options
  })
}
