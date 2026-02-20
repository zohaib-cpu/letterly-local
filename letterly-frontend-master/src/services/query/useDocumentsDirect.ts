import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { DocumentsDirectModel } from 'services/models/DocumentsDirectModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useDocumentsDirect: ApiQueryHook<
  typeof QUERY_KEY.DOCUMENTS_DIRECT,
  DocumentsDirectModel
> = (queryParams, options = {}) => {
  const [id, organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.DOCUMENTS_DIRECT, ...queryParams],
    queryFn: async (context) => {
      return api.getDocumentsDirect(id, organization, {
        ...params,
        signal: context.signal
      })
    },
    select: (data) => new DocumentsDirectModel(data),
    ...options
  })
}
