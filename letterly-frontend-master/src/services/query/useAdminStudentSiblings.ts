import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminStudentSiblingsModel } from '../models/AdminStudentSiblings'

export const useAdminStudentSiblings: ApiQueryHook<
  typeof QUERY_KEY.ADMIN_STUDENT_SIBLINGS,
  AdminStudentSiblingsModel
> = (queryParams, options = {}) => {
  const [id, organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ADMIN_STUDENT_SIBLINGS, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminStudentSiblings(id, organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminStudentSiblingsModel(data),
    ...options
  })
}
