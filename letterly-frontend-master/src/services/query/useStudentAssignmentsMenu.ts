import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { StudentAssignmentsMenuModel } from '../models/StudentAssignmentsMenuModel'

export const useStudentAssignmentsMenu: ApiQueryHook<
  typeof QUERY_KEY.STUDENT_ASSIGNMENTS_MENU,
  StudentAssignmentsMenuModel
> = (queryParams, options = {}) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STUDENT_ASSIGNMENTS_MENU, ...queryParams],
    queryFn: async (context) => {
      return api.getStudentAssignmentsMenu(organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new StudentAssignmentsMenuModel(data),
    ...options
  })
}
