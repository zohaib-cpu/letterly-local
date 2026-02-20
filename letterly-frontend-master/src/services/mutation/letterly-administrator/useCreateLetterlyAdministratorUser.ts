import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from '@/services/api'
import { MUTATION_KEY } from '../../../data/tanstack-key'

type Params = Parameters<typeof api.createLetterlyAdministratorUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createLetterlyAdministratorUser>>
>

export function useCreateLetterlyAdministratorUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_LETTERLY_ADMINISTRATOR_USER],
    mutationFn: async (params: Params) => api.createLetterlyAdministratorUser(...params),
    ...options
  })
}
