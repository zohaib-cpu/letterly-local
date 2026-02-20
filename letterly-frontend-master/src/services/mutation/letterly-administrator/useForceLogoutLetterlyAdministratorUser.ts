import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '@/data/tanstack-key'

type Params = Parameters<typeof api.forceLogoutLetterlyAdministratorUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.forceLogoutLetterlyAdministratorUser>>
>

export function useForceLogoutLetterlyAdministratorUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.FORCE_LOGOUT_LETTERLY_ADMINISTRATOR_USER],
    mutationFn: async (params: Params) => api.forceLogoutLetterlyAdministratorUser(...params),
    ...options
  })
}
