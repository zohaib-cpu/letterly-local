import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from '@/services/api'
import { MUTATION_KEY } from '../../../data/tanstack-key'

type Params = Parameters<typeof api.updateLetterlyAdministratorUserPassword>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.updateLetterlyAdministratorUserPassword>>
>

export function useSetPasswordLetterlyAdministratorUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.SET_PASSWORD_LETTERLY_ADMINISTRATOR_USER],
    mutationFn: async (params: Params) => api.updateLetterlyAdministratorUserPassword(...params),
    ...options
  })
}
