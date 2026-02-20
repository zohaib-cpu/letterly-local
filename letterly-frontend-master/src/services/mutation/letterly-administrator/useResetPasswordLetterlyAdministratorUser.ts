import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from '@/services/api'
import { MUTATION_KEY } from '../../../data/tanstack-key'

type Params = Parameters<typeof api.resetPasswordLetterlyAdministratorUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.resetPasswordLetterlyAdministratorUser>>
>

export function useResetPasswordLetterlyAdministratorUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.RESET_PASSWORD_LETTERLY_ADMINISTRATOR_USER],
    mutationFn: async (params: Params) => api.resetPasswordLetterlyAdministratorUser(...params),
    ...options
  })
}
