import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { DocumentStaticKeywordTypesModel } from '../models/DocumentStaticKeywordTypesModel'

export const useDocumentStaticKeywordTypes: ApiQueryHook<
  typeof QUERY_KEY.DOCUMENT_STATIC_KEYWORD_TYPES,
  DocumentStaticKeywordTypesModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.DOCUMENT_STATIC_KEYWORD_TYPES, ...queryParams],
    queryFn: async (context) => {
      return api.getDocumentStaticKeywordTypes(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new DocumentStaticKeywordTypesModel(data),
    ...options
  })
}
