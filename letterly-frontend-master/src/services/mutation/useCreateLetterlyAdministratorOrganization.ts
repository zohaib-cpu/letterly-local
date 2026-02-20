import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createLetterlyAdministratorOrganization>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createLetterlyAdministratorOrganization>>
>

export function useCreateLetterlyAdministratorOrganization(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_LETTERLY_ADMINISTRATOR_ORGANIZATION],
    mutationFn: async (params: Params) => api.createLetterlyAdministratorOrganization(...params),
    ...options
  })
}
