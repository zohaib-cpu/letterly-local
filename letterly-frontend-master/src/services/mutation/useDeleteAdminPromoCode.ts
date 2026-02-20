import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.deleteAdminPromoCode>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.deleteAdminPromoCode>>>

export function useDeleteAdminPromoCode(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.DELETE_ADMIN_PROMO_CODE],
    mutationFn: async (params: Params) => api.deleteAdminPromoCode(...params),
    ...options
  })
}
