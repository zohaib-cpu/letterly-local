import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { NotificationsEmailsModel } from '../models/NotificationsEmailsModel'
import { QUERY_KEY } from '@/data/tanstack-key'

export const useNotificationsEmails: ApiQueryHook<
  typeof QUERY_KEY.NOTIFICATIONS_EMAILS,
  NotificationsEmailsModel
> = (queryParams, options = {}) => {
  const [query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.NOTIFICATIONS_EMAILS, ...queryParams],
    queryFn: async (context) => {
      return api.getNotificationsEmails(query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new NotificationsEmailsModel(data),
    ...options
  })
}
