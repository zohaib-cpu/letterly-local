import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { CoachClassTopicsModel } from '../models/CoachClassTopicsModel'

export const useCoachClassTopic: ApiQueryHook<
  typeof QUERY_KEY.COACH_CLASS_TOPICS,
  CoachClassTopicsModel
> = (queryParams, options = {}) => {
  const [organization, classId, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.COACH_CLASS_TOPICS, ...queryParams],
    queryFn: async (context) => {
      return api.getCoachClassTopics(organization, classId, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new CoachClassTopicsModel(data),
    ...options
  })
}
