import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { CoachGlobalAssignmentsGroupDailyModel } from 'services/models/CoachGlobalAssignmentsGroupDailyModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useCoachGlobalAssignmentsGroupDaily: ApiQueryHook<
  typeof QUERY_KEY.COACH_GLOBAL_ASSIGNMENTS_GROUP_DAILY,
  CoachGlobalAssignmentsGroupDailyModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.COACH_GLOBAL_ASSIGNMENTS_GROUP_DAILY, ...queryParams],
    queryFn: async (context) => {
      return api.getGlobalCoachAssignmentsGroupDaily(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new CoachGlobalAssignmentsGroupDailyModel(data),
    ...options
  })
}
