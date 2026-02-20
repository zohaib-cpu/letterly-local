import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { QUERY_KEY } from '../../data/tanstack-key'
import { DocumentStaticAttributeDataTypesModel } from '../models/DocumentStaticAttributeDataTypesModel'

export const useDocumentStaticAttributeDataTypes: ApiQueryHook<
  typeof QUERY_KEY.DOCUMENT_STATIC_ATTRIBUTE_DATA_TYPES,
  DocumentStaticAttributeDataTypesModel
> = (queryParams, options = {}) => {
  const [organization, query, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.DOCUMENT_STATIC_ATTRIBUTE_DATA_TYPES, ...queryParams],
    queryFn: async (context) => {
      return api.getDocumentStaticAttributeDataTypes(organization, query, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new DocumentStaticAttributeDataTypesModel(data),
    ...options
  })
}
