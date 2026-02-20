import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminPromoCodesModel } from '../models/AdminPromoCodesModel'

export const useAdminPromoCodes: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_PROMO_CODES,
  AdminPromoCodesModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_PROMO_CODES, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminPromoCodes(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminPromoCodesModel(data),
    ...options
  })
}
