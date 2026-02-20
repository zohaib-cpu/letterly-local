import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useClassAssignmentCounts = (queryParams: [string, number, any?], options = {}) => {
  const [organization, classId, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.CLASS_ASSIGNMENT_COUNTS, ...queryParams],
    queryFn: async (context) => {
      return api.getClassAssignmentCounts(classId, organization, {
        ...params,
        signal: context.signal
      })
    },
    ...options
  })
}
