import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { StudentAssignmentsGroupDailyModel } from '@/services/models/StudentAssignmentsGroupDailyModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useStudentAssignmentsGroupDaily: ApiQueryHook<
  typeof QUERY_KEY.STUDENT_ASSIGNMENTS_GROUP_DAILY,
  StudentAssignmentsGroupDailyModel
> = (queryParams, options = {}) => {
  const [organization, classId, classTopicId, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STUDENT_ASSIGNMENTS_GROUP_DAILY, ...queryParams],
    queryFn: async (context) => {
      return api.getStudentAssignmentsGroupDaily(organization, classId, classTopicId, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new StudentAssignmentsGroupDailyModel(data),
    ...options
  })
}
