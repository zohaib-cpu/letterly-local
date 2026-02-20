import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { RubricNamesModel } from '../models/RubricNamesModel'

export const useRubricNames: ApiQueryHook<typeof QUERY_KEY.RUBRIC_NAMES, RubricNamesModel> = (
  queryParams,
  options = {}
) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.RUBRIC_NAMES, ...queryParams],
    queryFn: async (context) => {
      return api.getRubricNames(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new RubricNamesModel(data),
    ...options
  })
}
