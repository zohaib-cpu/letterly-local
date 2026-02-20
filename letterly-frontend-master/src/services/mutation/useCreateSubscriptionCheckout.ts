import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

interface SubscriptionCheckoutParams {
  subscriptionPlanId: number
  successUrl: string
  cancelUrl: string
}

type Params = [string, SubscriptionCheckoutParams]
type Options = HookMutationOptions<
  Params,
  Awaited<ReturnType<typeof api.createSubscriptionCheckout>>
>

export function useCreateSubscriptionCheckout(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_SUBSCRIPTION_CHECKOUT],
    mutationFn: async ([organization, body]: Params) => {
      const response = await api.createSubscriptionCheckout(organization, body)
      return response as { checkoutUrl: string }
    },
    ...options
  })
}
