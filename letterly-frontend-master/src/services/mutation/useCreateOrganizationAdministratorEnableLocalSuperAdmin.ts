import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createOrganizationAdministratorEnableLocalSuperAdmin>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createOrganizationAdministratorEnableLocalSuperAdmin>>
>

export function useCreateOrganizationAdministratorEnableLocalSuperAdmin(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_ORGANIZATION_ADMINISTRATOR_ENABLE_LOCAL_SUPER_ADMIN],
    mutationFn: async (params: Params) =>
      api.createOrganizationAdministratorEnableLocalSuperAdmin(...params),
    ...options
  })
}
