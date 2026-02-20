import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { DocumentsTagsByIdModel } from '../models/DocumentsTagsByIdModel'

export const useGetDocumentsTagsById: ApiQueryHook<
  typeof QUERY_KEY.DOCUMENTS_TAGS_BY_ID,
  DocumentsTagsByIdModel
> = (queryParams, options = {}) => {
  const [id, organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.DOCUMENTS_TAGS_BY_ID, ...queryParams],
    queryFn: async (context) => {
      return api.getDocumentsTagsById(id, organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new DocumentsTagsByIdModel(data),
    ...options
  })
}
