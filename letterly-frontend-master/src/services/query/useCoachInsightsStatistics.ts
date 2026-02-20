import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { CoachInsightsStatisticsModel } from '../models/CoachInsightsStatisticsModel'

export const useCoachInsightsStatistics: ApiQueryHook<
  typeof QUERY_KEY.COACH_INSIGHTS_STATISTICS,
  CoachInsightsStatisticsModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.COACH_INSIGHTS_STATISTICS, ...queryParams],
    queryFn: async (context) => {
      return api.getCoachInsightsStatistics(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new CoachInsightsStatisticsModel(data),
    ...options
  })
}
