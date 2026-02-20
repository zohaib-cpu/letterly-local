import { useQuery } from '@tanstack/react-query'

import { api } from 'services/api'
import { ApiQueryHook } from 'services/models/ApiModel'
import { BookmarksModel } from '@/services/models/BookmarksModel'
import { QUERY_KEY } from '../../data/tanstack-key'

export const useBookmarks: ApiQueryHook<typeof QUERY_KEY.BOOKMARKS, BookmarksModel> = (
  queryParams,
  options = {}
) => {
  const [organization, params] = queryParams

  return useQuery({
    queryKey: [QUERY_KEY.BOOKMARKS, ...queryParams],
    queryFn: async () => {
      return api.getBookmarks(organization, {
        ...params
      })
    },
    select: (data) => new BookmarksModel(data),
    ...options
  })
}
