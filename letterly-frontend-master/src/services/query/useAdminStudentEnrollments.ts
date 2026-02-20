import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminStudentEnrollmentsModel } from '../models/AdminStudentEnrollmentsModel'

export const useAdminStudentEnrollments: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_STUDENT_ENROLLMENTS,
  AdminStudentEnrollmentsModel
> = (queryParams, options = {}) => {
  const [id, organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_STUDENT_ENROLLMENTS, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminStudentEnrollments(id, organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminStudentEnrollmentsModel(data),
    ...options
  })
}
