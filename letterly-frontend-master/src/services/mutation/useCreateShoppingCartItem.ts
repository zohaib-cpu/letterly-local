import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.createShoppingCartItem>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.createShoppingCartItem>>>

export function useCreateShoppingCartItem(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.CREATE_SHOPPING_CART_ITEM],
    mutationFn: async (params: Params) => api.createShoppingCartItem(...params),
    ...options
  })
}
