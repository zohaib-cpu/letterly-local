import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from '@/services/api'
import { MUTATION_KEY } from '../../../data/tanstack-key'

type Params = Parameters<typeof api.removeLetterlyAdministratorAccessCode>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.removeLetterlyAdministratorAccessCode>>
>

export function useRemoveAccessCodeLetterlyAdministratorUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.REMOVE_ACCESS_CODE_LETTERLY_ADMINISTRATOR],
    mutationFn: async (params: Params) => api.removeLetterlyAdministratorAccessCode(...params),
    ...options
  })
}
