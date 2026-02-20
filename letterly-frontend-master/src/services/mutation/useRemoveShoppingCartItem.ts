import { HookMutationOptions, useMutation } from '@tanstack/react-query'

import { api } from 'services/api'
import { MUTATION_KEY } from '../../data/tanstack-key'

type Params = Parameters<typeof api.removeShoppingCartItem>
type Options = HookMutationOptions<Params, Awaited<ReturnType<typeof api.removeShoppingCartItem>>>

export function useRemoveShoppingCartItem(options: Options = {}) {
  return useMutation({
    mutationKey: [MUTATION_KEY.REMOVE_SHOPPING_CART_ITEM],
    mutationFn: async (params: Params) => api.removeShoppingCartItem(...params),
    ...options
  })
}
