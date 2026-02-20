import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAdminSubscriptionPlanActive>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.updateAdminSubscriptionPlanActive>>
>

export function useUpdateAdminSubscriptionPlanActive(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ADMIN_SUBSCRIPTION_PLAN_ACTIVE],
    mutationFn: async (params: Params) => api.updateAdminSubscriptionPlanActive(...params),
    ...options
  })
}
