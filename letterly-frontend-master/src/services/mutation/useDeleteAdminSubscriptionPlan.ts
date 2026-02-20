import { HookMutationOptions, useMutation, useQueryClient } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'
import { QUERY_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.deleteAdminSubscriptionPlan>
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.deleteAdminSubscriptionPlan>>
>

export function useDeleteAdminSubscriptionPlan(options: Options = {}) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: [MUTATION_KEY.DELETE_ADMIN_SUBSCRIPTION_PLAN],
    mutationFn: async (params: Params) => api.deleteAdminSubscriptionPlan(...params),
    onSuccess: (data, variables, context) => {
      // Invalidate subscription plans query to refresh the list
      const [organization] = variables
      // Use predicate to match all queries that start with the key (handles queryParams)
      queryClient.invalidateQueries({
        predicate: (query) => 
          query.queryKey[0] === QUERY_KEY.ADMIN_SUBSCRIPTION_PLANS &&
          query.queryKey[1] === organization,
        refetchType: 'active'
      })
      // Also invalidate regular subscription plans query
      queryClient.invalidateQueries({
        predicate: (query) => 
          query.queryKey[0] === QUERY_KEY.SUBSCRIPTION_PLANS &&
          query.queryKey[1] === organization,
        refetchType: 'active'
      })
      // Also invalidate user subscriptions query in case plan status affects it
      queryClient.invalidateQueries({
        predicate: (query) => 
          query.queryKey[0] === QUERY_KEY.ADMIN_USER_SUBSCRIPTIONS &&
          query.queryKey[1] === organization,
        refetchType: 'active'
      })
      // Call the original onSuccess if provided
      options.onSuccess?.(data, variables, context)
    },
    ...options
  })
}
