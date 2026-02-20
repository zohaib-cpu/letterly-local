import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { StudentInsightsStatisticsModel } from '@/services/models/StudentInsightsStatisticsModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useStudentInsightsStatistics: ApiQueryHook<
  typeof QUERY_KEY.STUDENT_INSIGHTS_STATISTICS,
  StudentInsightsStatisticsModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STUDENT_INSIGHTS_STATISTICS, ...queryParams],
    queryFn: async (context) => {
      return api.getStudentInsightsStatistics(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new StudentInsightsStatisticsModel(data),
    ...options
  })
}
