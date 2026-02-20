import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.updateAdminPromoCode>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.updateAdminPromoCode>>>

export function useUpdateAdminPromoCode(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.UPDATE_ADMIN_PROMO_CODE],
    mutationFn: async (params: Params) => api.updateAdminPromoCode(...params),
    ...options
  })
}
