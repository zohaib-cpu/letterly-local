import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { DocumentTagsTypesModel } from '../models/DocumentTagsTypesModel'

export const useDocumentTagsTypes: ApiQueryHook<
  typeof QUERY_KEY.DOCUMENT_TAGS_TYPES,
  DocumentTagsTypesModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.DOCUMENT_TAGS_TYPES, ...queryParams],
    queryFn: async (context) => {
      return api.getDocumentTagTypes(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new DocumentTagsTypesModel(data),
    ...options
  })
}
