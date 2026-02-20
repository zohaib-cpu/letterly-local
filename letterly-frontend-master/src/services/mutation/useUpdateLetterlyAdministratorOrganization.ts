import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateLetterlyAdministratorOrganization>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.updateLetterlyAdministratorOrganization>>
>

export function useUpdateLetterlyAdminOrganization(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_LETTERLY_ADMINISTRATOR_ORGANIZATION],
    mutationFn: async (params: Params) => api.updateLetterlyAdministratorOrganization(...params),
    ...options
  })
}
