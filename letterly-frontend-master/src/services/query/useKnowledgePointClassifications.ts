import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { KnowledgePointClassificationsModel } from '../models/KnowledgePointClassificationsModel'

export const useKnowledgePointClassifications: ApiQueryHook<
  typeof QUERY_KEY.KNOWLEDGE_POINT_CLASSIFICATIONS,
  KnowledgePointClassificationsModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.KNOWLEDGE_POINT_CLASSIFICATIONS, ...queryParams],
    queryFn: async (context) => {
      return api.getKnowledgePointClassifications(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new KnowledgePointClassificationsModel(data),
    ...options
  })
}
