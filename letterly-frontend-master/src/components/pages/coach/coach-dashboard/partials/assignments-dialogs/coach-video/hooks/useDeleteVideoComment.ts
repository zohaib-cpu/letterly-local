import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/services/api'
import { useOrganization } from '@/hooks/useOrganization'

interface DeleteVideoCommentData {
  classId: number
  classTopicId: number
  assignmentId: number
  submissionId: number
  studentId: number
  commentId: number
}

export const useDeleteVideoComment = () => {
  const { organization } = useOrganization()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: DeleteVideoCommentData) => {
      const response = await api.deleteVideoComment(
        data.commentId,
        organization,
        data.classId,
        data.classTopicId,
        data.assignmentId,
        data.submissionId.toString(),
        data.studentId
      )
      return response
    },
    onSuccess: (data, variables) => {
      // Invalidate and refetch video comments
      queryClient.invalidateQueries({
        queryKey: [
          'video-comments',
          variables.classId,
          variables.classTopicId,
          variables.assignmentId,
          variables.submissionId,
          variables.studentId,
          organization
        ]
      })
    },
    onError: (error) => {
      console.error('Failed to delete video comment:', error)
    }
  })
}
