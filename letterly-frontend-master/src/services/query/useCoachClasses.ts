import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { CoachClassesModel } from '../models/CoachClassesModel'

export const useCoachClasses: ApiQueryHook<typeof QUERY_KEY.COACH_CLASSES, CoachClassesModel> = (
  queryParams,
  options = {}
) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.COACH_CLASSES, ...queryParams],
    queryFn: async (context) => {
      return api.getCoachClasses(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new CoachClassesModel(data),
    ...options
  })
}
