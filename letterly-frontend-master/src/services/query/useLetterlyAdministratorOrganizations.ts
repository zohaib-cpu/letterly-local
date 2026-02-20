import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { LetterlyAdministratorOrganizationsModel } from '../models/LetterlyAdministratorOrganizationsModel'

export const useLetterlyAdministratorOrganizations: ApiQueryHook<
  typeof QUERY_KEY.LETTERLY_ADMINISTRATOR_ORGANIZATIONS,
  LetterlyAdministratorOrganizationsModel
> = (queryParams, options = {}) => {
  const [query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.LETTERLY_ADMINISTRATOR_ORGANIZATIONS, ...queryParams],
    queryFn: async (context) => {
      return api.getLetterlyAdministratorOrganizations(query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new LetterlyAdministratorOrganizationsModel(data),
    ...options
  })
}
