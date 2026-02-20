import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { StudentAssignmentsModel } from 'services/models/StudentAssignmentsModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useStudentAssignments: ApiQueryHook<
  typeof QUERY_KEY.STUDENT_ASSIGNMENTS,
  StudentAssignmentsModel
> = (queryParams, options = {}) => {
  const [organization, classId, classTopicId, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STUDENT_ASSIGNMENTS, ...queryParams],
    queryFn: async (context) => {
      return api.getStudentAssignments(organization, classId, classTopicId, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new StudentAssignmentsModel(data),
    ...options
  })
}
