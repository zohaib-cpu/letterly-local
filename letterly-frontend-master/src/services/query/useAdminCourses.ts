import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminCoursesModel } from '../models/AdminCoursesModel'

export const useAdminCourses: ApiQueryHook<typeof QUERY_KEY.ADMIN_COURSES, AdminCoursesModel> = (
  queryParams,
  options = {}
) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_COURSES, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminCourses(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminCoursesModel(data),
    ...options
  })
}
