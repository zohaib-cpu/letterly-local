import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '@/data/tanstack-key'

type Params = Parameters<typeof api.updateLetterlyAdministratorForceVerifyAttributes>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.updateLetterlyAdministratorForceVerifyAttributes>>
>

export function useUpdateLetterlyAdministratorForceVerifyAttributes(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_LETTERLY_ADMINISTRATOR_FORCE_VERIFY],
    mutationFn: async (params: Params) =>
      api.updateLetterlyAdministratorForceVerifyAttributes(...params),
    ...options
  })
}
