import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { CoachInsightsMatrixModel } from '../models/CoachInsightsMatrixModel'

export const useCoachInsightsMatrix: ApiQueryHook<
  typeof QUERY_KEY.COACH_INSIGHTS_MATRIX,
  CoachInsightsMatrixModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.COACH_INSIGHTS_MATRIX, ...queryParams],
    queryFn: async (context) => {
      return api.getCoachInsightsMatrix(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new CoachInsightsMatrixModel(data),
    ...options
  })
}
