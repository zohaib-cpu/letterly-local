import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from '@/services/api'
import { MUTATION_KEY } from '../../../data/tanstack-key'

type Params = Parameters<typeof api.resetAccessCodeLetterlyAdministratorUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.resetAccessCodeLetterlyAdministratorUser>>
>

export function useResetAccessCodeLetterlyAdministratorUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.RESET_ACCESS_CODE_LETTERLY_ADMINISTRATOR_USER],
    mutationFn: async (params: Params) => api.resetAccessCodeLetterlyAdministratorUser(...params),
    ...options
  })
}
