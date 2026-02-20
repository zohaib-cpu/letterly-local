import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createAdminPromoCode>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createAdminPromoCode>>>

export function useCreateAdminPromoCode(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_ADMIN_PROMO_CODE],
    mutationFn: async (params: Params) => api.createAdminPromoCode(...params),
    ...options
  })
}
