import { QUERY_KEY } from '@/data/tanstack-key'
import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { NotificationsModel } from 'services/models/NotificationsModel'

export const useNotifications: ApiQueryHook<typeof QUERY_KEY.NOTIFICATIONS, NotificationsModel> = (
  queryParams,
  options = {}
) => {
  const [query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.NOTIFICATIONS, ...queryParams],
    queryFn: async (context) => {
      return api.getNotifications(query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new NotificationsModel(data),
    ...options
  })
}
