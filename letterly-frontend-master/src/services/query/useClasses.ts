import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { ClassesModel } from 'services/models/ClassesModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useClasses: ApiQueryHook<typeof QUERY_KEY.CLASSES, ClassesModel> = (
  queryParams,
  options = {}
) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.CLASSES, ...queryParams],
    queryFn: async (context) => {
      return api.getClasses(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new ClassesModel(data),
    ...options
  })
}
