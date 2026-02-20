import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminCoachStudentsModel } from '../models/AdminCoachStudentsModel'

export const useAdminCoachStudents: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_COACH_STUDENTS,
  AdminCoachStudentsModel
> = (queryParams, options = {}) => {
  const [id, organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_COACH_STUDENTS, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminCoachStudents(id, organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminCoachStudentsModel(data),
    ...options
  })
}
