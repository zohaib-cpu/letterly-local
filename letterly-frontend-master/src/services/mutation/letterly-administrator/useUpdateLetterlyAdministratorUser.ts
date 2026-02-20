import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from '@/services/api'
import { MUTATION_KEY } from '../../../data/tanstack-key'

type Params = Parameters<typeof api.updateLetterlyAdministratorUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.updateLetterlyAdministratorUser>>
>

export function useUpdateLetterlyAdministratorUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_LETTERLY_ADMINISTRATOR_USER],
    mutationFn: async (params: Params) => api.updateLetterlyAdministratorUser(...params),
    ...options
  })
}
