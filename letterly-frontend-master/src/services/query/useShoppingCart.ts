import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { ShoppingCartModel } from '../models/ShoppingCartModel'

export const useShoppingCart: ApiQueryHook<typeof QUERY_KEY.SHOPPING_CART, ShoppingCartModel> = (
  queryParams,
  options = {}
) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.SHOPPING_CART, ...queryParams],
    queryFn: async (context) => {
      return api.getShoppingCart(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new ShoppingCartModel(data),
    ...options
  })
}
