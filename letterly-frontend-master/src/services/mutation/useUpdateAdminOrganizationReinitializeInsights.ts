import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '@/data/tanstack-key'

type Params = Parameters<typeof api.updateOrganizationAdministratorReinitializeInsights>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.updateOrganizationAdministratorReinitializeInsights>>
>

export function useUpdateAdminOrganizationReinitializeInsights(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ADMIN_ORGANIZATION_REINITIALIZE_INSIGHTS],
    mutationFn: async (params: Params) =>
      api.updateOrganizationAdministratorReinitializeInsights(...params),
    ...options
  })
}
