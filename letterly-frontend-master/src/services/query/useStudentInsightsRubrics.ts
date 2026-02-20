import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { StudentInsightsRubricsModel } from '@/services/models/StudentInsightsRubricsModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useStudentInsightsRubrics: ApiQueryHook<
  typeof QUERY_KEY.STUDENT_INSIGHTS_RUBRICS,
  StudentInsightsRubricsModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STUDENT_INSIGHTS_RUBRICS, ...queryParams],
    queryFn: async (context) => {
      return api.getStudentInsightsRubrics(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new StudentInsightsRubricsModel(data),
    ...options
  })
}
