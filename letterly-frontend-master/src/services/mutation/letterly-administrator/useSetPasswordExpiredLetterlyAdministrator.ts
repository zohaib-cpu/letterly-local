import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from '@/services/api'
import { MUTATION_KEY } from '../../../data/tanstack-key'

type Params = Parameters<typeof api.setPasswordExpiredLetterlyAdministratorUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.setPasswordExpiredLetterlyAdministratorUser>>
>

export function useSetPasswordExpiredLetterlyAdministrator(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.SET_PASSWORD_EXPIRED_LETTELRY_ADMINISTRATOR],
    mutationFn: async (params: Params) =>
      api.setPasswordExpiredLetterlyAdministratorUser(...params),
    ...options
  })
}
