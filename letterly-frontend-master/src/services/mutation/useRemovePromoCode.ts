import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.removePromoCode>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.removePromoCode>>>

export function useRemovePromoCode(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.REMOVE_PROMO_CODE],
    mutationFn: async (params: Params) => api.removePromoCode(...params),
    ...options
  })
}
