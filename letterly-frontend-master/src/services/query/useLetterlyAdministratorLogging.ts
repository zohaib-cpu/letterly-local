import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { LetterlyAdministratorLoggingModel } from '@/services/models/LetterlyAdministratorLoggingModel'

export const useLetterlyAdministratorLogging: ApiQueryHook<
  typeof QUERY_KEY.LETTERLY_ADMINISTRATOR_LOGGING,
  LetterlyAdministratorLoggingModel
> = (queryParams, options = {}) => {
  const [query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.LETTERLY_ADMINISTRATOR_LOGGING, ...queryParams],
    queryFn: async (context) => {
      return api.getLetterlyAdministartorLogging(query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new LetterlyAdministratorLoggingModel(data),
    ...options
  })
}
