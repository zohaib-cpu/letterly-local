import { useOrganization } from '../../../../../hooks/useOrganization'
import { useDeleteBookmark } from '../../../../../services/mutation/useDeleteBookmark'
import { queryClient } from '../../../../../lib/query-client'
import { QUERY_KEY } from '../../../../../data/tanstack-key'
import { useScope } from '../../../../../hooks/useScope'
import { promiseAll } from '../../../../../utils/promise'

export const useSubmitDeleteBookmark = () => {
  const { organization } = useOrganization()
  const deleteBookmark = useDeleteBookmark()
  const { isStudentScope } = useScope()

  const invalidateStudentQueries = () =>
    promiseAll([
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.STUDENT_CLASSES] }),
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.STUDENT_CLASSES_MENU] }),
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.STUDENT_GLOBAL_ASSIGNMENTS] })
    ])

  const submitDeleteBookmark = async (bookmarkId: string) => {
    try {
      await deleteBookmark.mutateAsync([bookmarkId, organization], {
        onSuccess: async () => {
          isStudentScope && (await invalidateStudentQueries())
        },
        onError: () => {
          queryClient.invalidateQueries({ queryKey: ['bookmarks', organization] })
        }
      })
    } catch (error) {
      console.error('Failed to delete bookmark:', error)
    }
  }

  return {
    submitDeleteBookmark
  }
}
