import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { LetterlyAdministratorUsersModel } from '@/services/models/LetteryAdminUsersModel'

export const useLetterlyAdministratorUsers: ApiQueryHook<
  typeof QUERY_KEY.LETTERLY_ADMINISTRATOR_USERS,
  LetterlyAdministratorUsersModel
> = (queryParams, options = {}) => {
  const [query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.LETTERLY_ADMINISTRATOR_USERS, ...queryParams],
    queryFn: async (context) => {
      return api.getLetterlyAdministratorUsers(query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new LetterlyAdministratorUsersModel(data),
    ...options
  })
}
