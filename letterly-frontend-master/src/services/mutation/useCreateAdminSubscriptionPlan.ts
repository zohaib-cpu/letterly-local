import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createAdminSubscriptionPlan>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createAdminSubscriptionPlan>>
>

export function useCreateAdminSubscriptionPlan(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_ADMIN_SUBSCRIPTION_PLAN],
    mutationFn: async (params: Params) => api.createAdminSubscriptionPlan(...params),
    ...options
  })
}
