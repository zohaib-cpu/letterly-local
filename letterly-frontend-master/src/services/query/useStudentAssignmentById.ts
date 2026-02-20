import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { StudentAssignmentByIdModel } from '../models/StudentAssignmentByIdModel'

export const useStudentAssignmentById: ApiQueryHook<
  typeof QUERY_KEY.STUDENT_ASSIGNMENT_BY_ID,
  StudentAssignmentByIdModel
> = (queryParams, options = {}) => {
  const [id, organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STUDENT_ASSIGNMENT_BY_ID, ...queryParams],
    queryFn: async (context) => {
      return api.getStudentAssignmentById(id, organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new StudentAssignmentByIdModel(data),
    ...options
  })
}
