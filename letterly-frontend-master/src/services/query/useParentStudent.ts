import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { ParentStudentModel } from '../models/ParentStudentModel'

export const useParentStudent: ApiQueryHook<typeof QUERY_KEY.PARENT_STUDENT, ParentStudentModel> = (
  queryParams,
  options = {}
) => {
  const [studentId, organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.PARENT_STUDENT, ...queryParams],
    queryFn: async (context) => {
      return api.getParentStudent(studentId, organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new ParentStudentModel(data),
    ...options
  })
}
