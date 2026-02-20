import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.applyPromoCode>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.applyPromoCode>>>

export function useApplyPromoCode(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.APPLY_PROMO_CODE],
    mutationFn: async (params: Params) => api.applyPromoCode(...params),
    ...options
  })
}
