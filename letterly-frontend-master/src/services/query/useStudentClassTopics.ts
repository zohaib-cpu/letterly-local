import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { StudentClassTopicsModel } from 'services/models/StudentClassTopicsModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useStudentClassTopics: ApiQueryHook<
  typeof QUERY_KEY.STUDENT_CLASS_TOPICS,
  StudentClassTopicsModel
> = (queryParams, options = {}) => {
  const [organization, classId, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STUDENT_CLASS_TOPICS, ...queryParams],
    queryFn: async (context) => {
      return api.getStudentClassTopics(organization, classId, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new StudentClassTopicsModel(data),
    ...options
  })
}
