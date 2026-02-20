import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { CoachGlobalAssignmentsModel } from '../models/CoachGlobalAssignmentsModel'

export const useCoachGlobalAssignments: ApiQueryHook<
  typeof QUERY_KEY.COACH_GLOBAL_ASSIGNMENTS,
  CoachGlobalAssignmentsModel
> = (queryParams, options = {}) => {
  const [organization, query] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.COACH_GLOBAL_ASSIGNMENTS, ...queryParams],
    queryFn: async (context) => {
      return api.getGlobalCoachAssignments(organization, query, {
        signal: context.signal
      })
    },
    select: (data) => new CoachGlobalAssignmentsModel(data),
    ...options
  })
}
