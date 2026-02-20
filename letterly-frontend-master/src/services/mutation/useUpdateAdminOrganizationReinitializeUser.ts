import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '@/data/tanstack-key'

type Params = Parameters<typeof api.updateOrganizationAdministratorReinitializeUser>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.updateOrganizationAdministratorReinitializeUser>>
>

export function useUpdateAdminOrganizationReinitializeUser(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ADMIN_ORGANIZATION_REINITIALIZE_USER],
    mutationFn: async (params: Params) =>
      api.updateOrganizationAdministratorReinitializeUser(...params),
    ...options
  })
}
