import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { ParentStudentModel } from '../models/ParentChildrenModel'

export const useParentChildren: ApiQueryHook<
  typeof QUERY_KEY.PARENT_CHILDREN,
  ParentStudentModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.PARENT_CHILDREN, ...queryParams],
    queryFn: async (context) => {
      return api.getParentChildren(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new ParentStudentModel(data),
    ...options
  })
}
