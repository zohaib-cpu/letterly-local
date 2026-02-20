import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from '@/services/api'
import { MUTATION_KEY } from '../../../data/tanstack-key'

type Params = Parameters<typeof api.createLetterlyAdministratorEnableLetterlyAdmin>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createLetterlyAdministratorEnableLetterlyAdmin>>
>

export function useCreateLettterlyAdministratorEnableLetterlyAdmin(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_LETTERLY_ADMINISTRATOR_ENABLE_LETTERLY_ADMIN],
    mutationFn: async (params: Params) =>
      api.createLetterlyAdministratorEnableLetterlyAdmin(...params),
    ...options
  })
}
