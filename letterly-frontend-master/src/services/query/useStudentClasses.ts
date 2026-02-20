import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { StudentClassesModel } from '../models/StudentClassesModel'

export const useStudentClasses: ApiQueryHook<
  typeof QUERY_KEY.STUDENT_CLASSES,
  StudentClassesModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STUDENT_CLASSES, ...queryParams],
    queryFn: async (context) => {
      return api.getStudentClasses(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new StudentClassesModel(data),
    ...options
  })
}
