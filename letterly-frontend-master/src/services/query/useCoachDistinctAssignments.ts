import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { CoachDistinctAssignmentsModel } from '../models/CoachDistinctAssignments'

export const useCoachDistinctAssignments: ApiQueryHook<
  typeof QUERY_KEY.COACH_DISTINCT_ASSIGNMENTS,
  CoachDistinctAssignmentsModel
> = (queryParams, options = {}) => {
  const [organization, classId, classTopicId, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.COACH_DISTINCT_ASSIGNMENTS, ...queryParams],
    queryFn: async (context) => {
      return api.getCoachDistinctAssignments(organization, classId, classTopicId, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new CoachDistinctAssignmentsModel(data),
    ...options
  })
}
