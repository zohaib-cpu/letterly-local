import { useCreateBookmark } from '@/services/mutation/useCreateBookmark'
import { useOrganization } from '@/hooks/useOrganization'
import { queryClient } from '@/lib/query-client'
import { BOOKMARK_TYPE } from '../../../../../data/bookmark-type'
import { useToasts } from 'context/toast-provider'
import { catchAxiosError } from 'utils/catch-axios-error'
import { useFilters } from '@/services/query/useFilters'

export const useSubmitCreateBookmarkFolder = () => {
  const { organization } = useOrganization()
  const createBookmark = useCreateBookmark()
  const { data: filersData } = useFilters([])
  const bookmarkType = filersData?.getBookmarksType(BOOKMARK_TYPE.FOLDER).id
  const { addErrorToast, addSuccessToast } = useToasts()

  const submitCreateBookmark = async (bookmarkName: string) => {
    try {
      await createBookmark.mutateAsync(
        [
          organization,
          {
            bookmarkName,
            bookmark: bookmarkName,
            bookmarkType: bookmarkType
          }
        ],
        {
          onSuccess: () => {
            addSuccessToast(`Bookmark folder ${bookmarkName} has been created.`)
          },
          onError: (error) => {
            queryClient.invalidateQueries({ queryKey: ['bookmarks', organization] })
            addErrorToast(catchAxiosError(error))
          }
        }
      )
    } catch (error) {
      addErrorToast(`Error: ${catchAxiosError(error)}`)
    }
  }

  return {
    submitCreateBookmark
  }
}
