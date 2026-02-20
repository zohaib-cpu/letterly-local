import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { KnowledgePointsGlobalModel } from '@/services/models/KnowledgePointsGlobalModel'

export const useKnowledgePointsGlobal: ApiQueryHook<
  typeof QUERY_KEY.KNOWLEDGE_POINTS_GLOBAL,
  KnowledgePointsGlobalModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.KNOWLEDGE_POINTS_GLOBAL, ...queryParams],
    queryFn: async (context) => {
      return api.getKnowledgePointsGlobal(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new KnowledgePointsGlobalModel(data),
    ...options
  })
}
