import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { CoursesModel } from '../models/CoursesModel'

export const useCourses: ApiQueryHook<typeof QUERY_KEY.COURSES, CoursesModel> = (
  queryParams,
  options = {}
) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.COURSES, ...queryParams],
    queryFn: async (context) => {
      return api.getCourses(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new CoursesModel(data),
    ...options
  })
}
