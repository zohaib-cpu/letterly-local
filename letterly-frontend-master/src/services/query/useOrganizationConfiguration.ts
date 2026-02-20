import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { OrganizationConfigurationModel } from '../models/OrganizationConfigurationModel'

export const useOrganizationConfiguration: ApiQueryHook<
  typeof QUERY_KEY.ORGANIZATION_CONFIGURATION,
  OrganizationConfigurationModel
> = (queryParams, options = {}) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.ORGANIZATION_CONFIGURATION, ...queryParams],
    queryFn: async () => {
      return api.getOrganizationConfiguration(organization, {
        ...params
      })
    },
    select: (data) => new OrganizationConfigurationModel(data),
    ...options
  })
}
