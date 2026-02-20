import { useToasts } from 'context/toast-provider'
import { useOrganization } from 'hooks/useOrganization'
import { queryClient } from 'lib/query-client'
import { useCreateBookmark } from 'services/mutation/useCreateBookmark'
import { useDeleteBookmark } from 'services/mutation/useDeleteBookmark'
import { catchAxiosError } from 'utils/catch-axios-error'
import { useFilters } from '@/services/query/useFilters'
import { BookmarkType } from '../../../../../data/bookmark-type'
import { QUERY_KEY } from '../../../../../data/tanstack-key'
import { useScope } from '../../../../../hooks/useScope'
import { promiseAll } from '../../../../../utils/promise'

export const useSubmitToggleBookmark = (
  bookmarkId: number,
  bookmarkRelationId: number,
  bookmarkName: string,
  bookmarkType: BookmarkType,
  bookmarkDescription?: string
) => {
  const { isStudentScope } = useScope()
  const { organization } = useOrganization()
  const { addSuccessToast, addErrorToast } = useToasts()
  const { data: filersData } = useFilters([])
  const filteredBookmarkType = filersData?.getBookmarksType(bookmarkType).id

  const createBookmark = useCreateBookmark()
  const deleteBookmark = useDeleteBookmark()

  const invalidateStudentQueries = () =>
    promiseAll([
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.STUDENT_CLASSES] }),
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.STUDENT_CLASSES_MENU] }),
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.STUDENT_GLOBAL_ASSIGNMENTS] })
    ])
  const handleSubmit = async () => {
    try {
      if (bookmarkId) {
        await deleteBookmark.mutateAsync([String(bookmarkId), organization], {
          onSuccess: async () => {
            isStudentScope && (await invalidateStudentQueries())
            addSuccessToast('Bookmark has been removed.')
          },
          onError: () => {
            addErrorToast('Error occurred while removing bookmark. Please try again.')
          }
        })
      } else {
        await createBookmark.mutateAsync(
          [
            organization,
            {
              bookmark: bookmarkDescription || ' ',
              bookmarkType: filteredBookmarkType,
              bookmarkName: bookmarkName,
              bookmarkRelationId: bookmarkRelationId
            }
          ],
          {
            onSuccess: async () => {
              isStudentScope && (await invalidateStudentQueries())
              addSuccessToast('Bookmark has been added.')
            },
            onError: () => {
              addErrorToast('Error occurred while adding bookmark. Please try again.')
            }
          }
        )
      }
    } catch (error) {
      console.log(`Error: ${catchAxiosError(error)}`)
    }
  }

  return handleSubmit
}
