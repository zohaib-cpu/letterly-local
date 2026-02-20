import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useClassStudents = (
  queryParams: [number, string, Record<string, any>?],
  options: any = {}
) => {
  const [classId, organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.CLASS_STUDENTS, ...queryParams],
    queryFn: async (context) => {
      return api.getClassStudents(classId, organization, {
        ...params,
        signal: context.signal
      })
    },
    ...options
  })
}
