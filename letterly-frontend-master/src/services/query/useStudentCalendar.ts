import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { StudentCalendarModel } from '../models/StudentCalendarModel'

export const useStudentCalendar: ApiQueryHook<
  typeof QUERY_KEY.STUDENT_CALENDAR,
  StudentCalendarModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.STUDENT_CALENDAR, ...queryParams],
    queryFn: async (context) => {
      return api.getStudentCalendar(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new StudentCalendarModel(data),
    ...options
  })
}
