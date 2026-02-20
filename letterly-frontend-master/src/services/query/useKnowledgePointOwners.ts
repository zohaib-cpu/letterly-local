import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { KnowledgePointOwnersModel } from '../models/KnowledgePointOwnersModel'

export const useKnowledgePointOwners: ApiQueryHook<
  typeof QUERY_KEY.KNOWLEDGE_POINT_OWNERS,
  KnowledgePointOwnersModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.KNOWLEDGE_POINT_OWNERS, ...queryParams],
    queryFn: async (context) => {
      return api.getKnowledgePointOwners(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new KnowledgePointOwnersModel(data),
    ...options
  })
}
