import { useOrganization } from '@/hooks/useOrganization'
import { queryClient } from '@/lib/query-client'
import { useReorderBookmark } from '@/services/mutation/useReorderBookmark'
import { BookmarkOrderItem } from '@/services/LetterlyApi'

export const useUpdateReorderBookmarks = () => {
  const { organization } = useOrganization()
  const updateBookmark = useReorderBookmark()

  const submitChangeOrder = async (bookmarksPositions: BookmarkOrderItem[]) => {
    try {
      await updateBookmark.mutateAsync(
        [
          organization,
          {
            bookmarks: bookmarksPositions
          }
        ],
        {
          onError: () => {
            queryClient.invalidateQueries({ queryKey: ['bookmarks', organization] })
          }
        }
      )
    } catch (error) {
      console.error('Failed to update bookmark order')
    }
  }

  return {
    submitChangeOrder
  }
}
