import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { CoachAssignmentsModel } from 'services/models/CoachAssignmentsModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useCoachAssignments: ApiQueryHook<
  typeof QUERY_KEY.COACH_ASSIGNMENTS,
  CoachAssignmentsModel
> = (queryParams, options = {}) => {
  const [organization, classId, classTopicId, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.COACH_ASSIGNMENTS, ...queryParams],
    queryFn: async (context) => {
      return api.getCoachAssignments(organization, classId, classTopicId, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new CoachAssignmentsModel(data),
    ...options
  })
}
