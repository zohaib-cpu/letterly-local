import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { CoachStudentsModel } from '../models/CoachStudentsModel'

export const useCoachStudents: ApiQueryHook<typeof QUERY_KEY.COACH_STUDENTS, CoachStudentsModel> = (
  queryParams,
  options = {}
) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.COACH_STUDENTS, ...queryParams],
    queryFn: async (context) => {
      return api.getCoachStudents(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new CoachStudentsModel(data),
    ...options
  })
}
