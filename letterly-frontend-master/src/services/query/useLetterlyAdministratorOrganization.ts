import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { LetterlyAdministratorOrganizationModel } from '../models/LetterlyAdministratorOrganizationModel'

export const useLetterlyAdministratorOrganization: ApiQueryHook<
  typeof QUERY_KEY.LETTERLY_ADMINISTRATOR_ORGANIZATION,
  LetterlyAdministratorOrganizationModel
> = (queryParams, options = {}) => {
  const [id, organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.LETTERLY_ADMINISTRATOR_ORGANIZATION, ...queryParams],
    queryFn: async (context) => {
      return api.getLetterlyAdministratorOrganization(id, organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new LetterlyAdministratorOrganizationModel(data),
    ...options
  })
}
