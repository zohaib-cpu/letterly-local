import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from '@/services/api'
import { MUTATION_KEY } from '../../../data/tanstack-key'

type Params = Parameters<typeof api.createLetterlyAdministratorEnableLocalAdmin>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createLetterlyAdministratorEnableLocalAdmin>>
>

export function useCreateLetterlyAdministratorEnableLocalAdmin(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_LETTERLY_ADMINISTRATOR_ENABLE_LOCAL_ADMIN],
    mutationFn: async (params: Params) =>
      api.createLetterlyAdministratorEnableLocalAdmin(...params),
    ...options
  })
}
