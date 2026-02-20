import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { StudentDashboardModel } from 'services/models/StudentDashboard'

export const useStudentDashboard: ApiQueryHook<
  typeof QUERY_KEY.STUDENT_DASHBOARD,
  StudentDashboardModel
> = (queryParams, options = {}) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STUDENT_DASHBOARD, ...queryParams],
    queryFn: async (context) => {
      return api.getStudentDashboard(organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new StudentDashboardModel(data),
    ...options
  })
}
