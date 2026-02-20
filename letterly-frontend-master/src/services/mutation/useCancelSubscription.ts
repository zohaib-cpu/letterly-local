import { HookMutationOptions, useMutation, useQueryClient } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'
import { QUERY_KEY } from '../../data/tanstack-key'

type Params = [string, number, { cancelAtPeriodEnd?: boolean }]
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.cancelSubscription>>>

export function useCancelSubscription(options: Options = {}) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: [MUTATION_KEY.CANCEL_SUBSCRIPTION],
    mutationFn: async ([organization, subscriptionId, body]: Params) => {
      return api.cancelSubscription(organization, subscriptionId, body)
    },
    onSuccess: (data, variables, context) => {
      // Invalidate subscriptions query to refetch
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.MY_SUBSCRIPTIONS, variables[0]]
      })
      // Call user's onSuccess if provided
      if (options.onSuccess) {
        options.onSuccess(data, variables, context)
      }
    },
    onError: (error, variables, context) => {
      // Call user's onError if provided
      if (options.onError) {
        options.onError(error, variables, context)
      }
    },
    onMutate: options.onMutate,
    onSettled: options.onSettled
  })
}
