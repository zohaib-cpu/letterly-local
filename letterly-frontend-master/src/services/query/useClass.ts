import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { ClassModel } from 'services/models/ClassModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useClass: ApiQueryHook<typeof QUERY_KEY.CLASS, ClassModel> = (
  queryParams,
  options = {}
) => {
  const [classId, organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.CLASS, ...queryParams],
    queryFn: async (context) => {
      return api.getClass(classId, organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new ClassModel(data),
    ...options
  })
}
