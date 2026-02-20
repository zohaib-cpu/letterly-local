import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { CoachInsightsRubricsModel } from '../models/CoachInsightsRubricsModel'

export const useCoachInsightsRubrics: ApiQueryHook<
  typeof QUERY_KEY.COACH_INSIGHTS_RUBRICS,
  CoachInsightsRubricsModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.COACH_INSIGHTS_RUBRICS, ...queryParams],
    queryFn: async (context) => {
      return api.getCoachInsightsRubrics(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new CoachInsightsRubricsModel(data),
    ...options
  })
}
