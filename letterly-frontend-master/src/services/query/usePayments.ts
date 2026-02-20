import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { PaymentsModel } from '../models/PaymentsModel'

export const usePayments: ApiQueryHook<typeof QUERY_KEY.PAYMENTS, PaymentsModel> = (
  queryParams,
  options = {}
) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.PAYMENTS, ...queryParams],
    queryFn: async (context) => {
      return api.getPayments(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new PaymentsModel(data),
    ...options
  })
}
