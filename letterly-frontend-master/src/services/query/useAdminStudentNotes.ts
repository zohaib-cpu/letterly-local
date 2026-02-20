import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { AdminStudentNotesModel } from '../models/AdminStudentNotes'

export const useAdminStudentNotes: ApiQueryHook<
  typeof QUERY_KEY.STUDENT_NOTES,
  AdminStudentNotesModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STUDENT_NOTES, ...queryParams],
    queryFn: async (context) => {
      return api.getAdminStudentNotes(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new AdminStudentNotesModel(data),
    ...options
  })
}
