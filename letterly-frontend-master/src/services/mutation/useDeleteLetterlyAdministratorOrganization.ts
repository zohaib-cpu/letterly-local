import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.deleteLetterlyAdministratorOrganization>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.deleteLetterlyAdministratorOrganization>>
>

export function useDeleteLetterlyAdministratorOrganization(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.DELETE_LETTERLY_ADMINISTRATOR_ORGANIZATION],
    mutationFn: async (params: Params) => api.deleteLetterlyAdministratorOrganization(...params),
    ...options
  })
}
