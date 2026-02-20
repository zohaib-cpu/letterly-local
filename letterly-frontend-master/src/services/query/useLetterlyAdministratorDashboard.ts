import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { LetterlyAdministratorDashboardModel } from '../models/LetterlyAdministratorDashboardModel'

export const useLetterlyAdministratorDashboard: ApiQueryHook<
  typeof QUERY_KEY.LETTERLY_ADMINISTRATOR_DASHBOARD,
  LetterlyAdministratorDashboardModel
> = (queryParams, options = {}) => {
  const [params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.LETTERLY_ADMINISTRATOR_DASHBOARD, ...queryParams],
    queryFn: async (context) => {
      return api.getLetterlyAdministratorDashboard({
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new LetterlyAdministratorDashboardModel(data),
    ...options
  })
}
