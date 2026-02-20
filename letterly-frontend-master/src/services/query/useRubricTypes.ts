import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { RubricTypesModel } from '../models/RubricTypesModel'

export const useRubricTypes: ApiQueryHook<typeof QUERY_KEY.RUBRIC_TYPES, RubricTypesModel> = (
  queryParams,
  options = {}
) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.RUBRIC_TYPES, ...queryParams],
    queryFn: async (context) => {
      return api.getRubricTypes(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new RubricTypesModel(data),
    ...options
  })
}
