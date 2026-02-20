import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { StudentGlobalAssignmentsGroupDailyModel } from 'services/models/StudentGlobalAssignmentsGroupDailyModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useStudentGlobalAssignmentsGroupDaily: ApiQueryHook<
  typeof QUERY_KEY.STUDENT_GLOBAL_ASSIGNMENTS_GROUP_DAILY,
  StudentGlobalAssignmentsGroupDailyModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STUDENT_GLOBAL_ASSIGNMENTS_GROUP_DAILY, ...queryParams],
    queryFn: async (context) => {
      return api.getGlobalStudentAssignmentsGroupDaily(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new StudentGlobalAssignmentsGroupDailyModel(data),
    ...options
  })
}
