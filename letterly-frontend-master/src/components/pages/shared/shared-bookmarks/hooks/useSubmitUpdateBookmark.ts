import { useUpdateBookmark } from '@/services/mutation/useUpdateBookmark'
import { useOrganization } from '@/hooks/useOrganization'
import { queryClient } from '@/lib/query-client'
import { BookmarkDto } from '@/services/LetterlyApi'
import { useToasts } from 'context/toast-provider'
import { catchAxiosError } from 'utils/catch-axios-error'

export const useSubmitUpdateBookmark = () => {
  const { organization } = useOrganization()
  const updateBookmark = useUpdateBookmark()
  const { addErrorToast } = useToasts()

  const submitUpdate = async (bookmarkId: string, newValue: string) => {
    try {
      await updateBookmark.mutateAsync(
        [
          bookmarkId,
          organization,
          {
            bookmarkName: newValue,
            bookmark: newValue
          }
        ],
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['bookmarks', organization] })
          },
          onError: () => {
            addErrorToast('Error occurred while updating bookmark. Please try again.')
          }
        }
      )
    } catch (error) {
      console.log(`Error: ${catchAxiosError(error)}`)
    }
  }

  const submitChangeFolder = async (
    bookmarkId: string,
    newFolderId: number | null,
    bookmark: BookmarkDto
  ) => {
    try {
      await updateBookmark.mutateAsync(
        [
          bookmarkId,
          organization,
          {
            // @TODO API requires number or undefined for newFolderId but I can't return undefined here
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-expect-error
            bookmarkFolder: newFolderId,
            bookmarkName: bookmark.bookmarkName,
            bookmark: bookmark.bookmark,
            bookmarkType: bookmark.bookmarkType?.id ? Number(bookmark.bookmarkType.id) : undefined
          }
        ],
        {
          onError: () => {
            queryClient.invalidateQueries({ queryKey: ['bookmarks', organization] })
            addErrorToast('Error occurred while updating bookmark. Please try again.')
          }
        }
      )
    } catch (error) {
      console.log(`Error: ${catchAxiosError(error)}`)
    }
  }

  return {
    submitUpdate,
    submitChangeFolder
  }
}
