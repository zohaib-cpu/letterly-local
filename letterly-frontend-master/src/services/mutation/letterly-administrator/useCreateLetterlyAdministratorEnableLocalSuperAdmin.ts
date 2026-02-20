import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from '@/services/api'
import { MUTATION_KEY } from '../../../data/tanstack-key'

type Params = Parameters<typeof api.createLetterlyAdministratorEnableLocalSuperAdmin>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createLetterlyAdministratorEnableLocalSuperAdmin>>
>

export function useCreateLetterlyAdministratorEnableLocalSuperAdmin(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_LETTERLY_ADMINISTRATOR_ENABLE_LOCAL_SUPER_ADMIN],
    mutationFn: async (params: Params) =>
      api.createLetterlyAdministratorEnableLocalSuperAdmin(...params),
    ...options
  })
}
