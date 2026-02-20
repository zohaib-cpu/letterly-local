import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { StudentClassesMenuModel } from '../models/StudentClassesMenuModel'

export const useStudentClassesMenu: ApiQueryHook<
  typeof QUERY_KEY.STUDENT_CLASSES_MENU,
  StudentClassesMenuModel
> = (queryParams, options = {}) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STUDENT_CLASSES_MENU, ...queryParams],
    queryFn: async (context) => {
      return api.getStudentClassesMenu(organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new StudentClassesMenuModel(data),
    ...options
  })
}
