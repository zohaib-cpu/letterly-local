import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { DocumentStaticFieldTypesModel } from '../models/DocumentStaticFieldTypesModel'

export const useDocumentStaticFieldTypes: ApiQueryHook<
  typeof QUERY_KEY.DOCUMENT_STATIC_FIELD_TYPES,
  DocumentStaticFieldTypesModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.DOCUMENT_STATIC_FIELD_TYPES, ...queryParams],
    queryFn: async (context) => {
      return api.getDocumentStaticFieldTypes(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new DocumentStaticFieldTypesModel(data),
    ...options
  })
}
