import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { DocumentStaticTypeScopesModel } from '../models/DocumentStaticTypeScopes'

export const useDocumentStaticTypeScopes: ApiQueryHook<
  typeof QUERY_KEY.DOCUMENT_STATIC_TYPE_SCOPES,
  DocumentStaticTypeScopesModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.DOCUMENT_STATIC_TYPE_SCOPES, ...queryParams],
    queryFn: async (context) => {
      return api.getDocumentStaticTypeScopes(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new DocumentStaticTypeScopesModel(data),
    ...options
  })
}
