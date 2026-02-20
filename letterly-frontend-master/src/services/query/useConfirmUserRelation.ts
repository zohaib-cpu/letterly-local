import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { ConfirmUserRelationModel } from '../models/ConfirmUserRelationModel'

export const useConfirmUserRelation: ApiQueryHook<
  typeof QUERY_KEY.CONFIRM_USER_RELATION,
  ConfirmUserRelationModel
> = (queryParams, options = {}) => {
  const [hash, organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.CONFIRM_USER_RELATION, ...queryParams],
    queryFn: async (context) => {
      return api.getConfirmUserRelation(hash, organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new ConfirmUserRelationModel(data),
    ...options
  })
}
