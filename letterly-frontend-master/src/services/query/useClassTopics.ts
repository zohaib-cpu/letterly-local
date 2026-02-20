import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { ClassTopicsModel } from '../models/ClassTopicsModel'

export const useClassTopics: ApiQueryHook<typeof QUERY_KEY.CLASS_TOPICS, ClassTopicsModel> = (
  queryParams,
  options = {}
) => {
  const [organization, classId, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.CLASS_TOPICS, ...queryParams],
    queryFn: async (context) => {
      return api.getClassTopics(organization, classId, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new ClassTopicsModel(data),
    ...options
  })
}
