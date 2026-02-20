import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createOrganizationAdministratorEnableLocalAdmin>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createOrganizationAdministratorEnableLocalAdmin>>
>

export function useCreateOrganizationAdministratorEnableLocalAdmin(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_ORGANIZATION_ADMINISTRATOR_ENABLE_LOCAL_ADMIN],
    mutationFn: async (params: Params) =>
      api.createOrganizationAdministratorEnableLocalAdmin(...params),
    ...options
  })
}
