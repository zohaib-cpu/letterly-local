import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { KnowledgePointsModel } from '../models/KnowledgePointsModel'

export const useKnowledgePoints: ApiQueryHook<
  typeof QUERY_KEY.KNOWLEDGE_POINTS,
  KnowledgePointsModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.KNOWLEDGE_POINTS, ...queryParams],
    queryFn: async (context) => {
      return api.getKnowledgePoints(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new KnowledgePointsModel(data),
    ...options
  })
}
