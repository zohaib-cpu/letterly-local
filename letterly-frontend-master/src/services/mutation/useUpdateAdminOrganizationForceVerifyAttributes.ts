import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAdminOrganizationForceVerifyAttributes>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.updateAdminOrganizationForceVerifyAttributes>>
>

export function useUpdateAdminOrganizationForceVerifyAttributes(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ADMIN_ORGANIZATION_FORCE_VERIFY],
    mutationFn: async (params: Params) =>
      api.updateAdminOrganizationForceVerifyAttributes(...params),
    ...options
  })
}
