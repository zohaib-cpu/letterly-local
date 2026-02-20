import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/services/api'
import { useOrganization } from '@/hooks/useOrganization'

interface DeleteStudentVideoCommentData {
  commentId: number
  submissionId: number
  classId: number
  classTopicId: number
  assignmentId: number
  studentId: number
}

export const useDeleteStudentVideoComment = () => {
  const { organization } = useOrganization()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: DeleteStudentVideoCommentData) => {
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
      // Invalidate and refetch student video comments
      queryClient.invalidateQueries({
        queryKey: [
          'student-video-comments',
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
      console.error('Failed to delete student video comment:', error)
    }
  })
}
