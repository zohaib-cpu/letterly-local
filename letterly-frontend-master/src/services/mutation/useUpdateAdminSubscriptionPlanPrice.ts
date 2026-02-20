import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAdminSubscriptionPlanPrice>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.updateAdminSubscriptionPlanPrice>>
>

export function useUpdateAdminSubscriptionPlanPrice(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ADMIN_SUBSCRIPTION_PLAN_PRICE],
    mutationFn: async (params: Params) => api.updateAdminSubscriptionPlanPrice(...params),
    ...options
  })
}
