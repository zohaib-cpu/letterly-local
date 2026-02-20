import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/services/api'
import { useOrganization } from '@/hooks/useOrganization'

interface UpdateStudentVideoCommentData {
  commentId: number
  submissionId: number
  classId: number
  classTopicId: number
  assignmentId: number
  studentId: number
  comment: string
  timestamp?: number
  parentCommentId?: number
  knowledgePointId?: number
}

export const useUpdateStudentVideoComment = () => {
  const { organization } = useOrganization()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: UpdateStudentVideoCommentData) => {
      const response = await api.updateStudentVideoComment(
        data.commentId,
        organization,
        data.classId,
        data.classTopicId,
        data.assignmentId,
        data.submissionId.toString(),
        {
          comment: data.comment,
          timestamp: data.timestamp,
          parentCommentId: data.parentCommentId,
          isStudentComment: true,
          knowledgePointId: data.knowledgePointId
        },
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
        ],
        refetchType: 'active' // Only refetch active queries
      })

      // Also update the cache optimistically with the new comment data
      queryClient.setQueryData(
        [
          'student-video-comments',
          variables.classId,
          variables.classTopicId,
          variables.assignmentId,
          variables.submissionId,
          variables.studentId,
          organization
        ],
        (oldData: any) => {
          if (!oldData || !Array.isArray(oldData)) return oldData

          return oldData.map((comment: any) =>
            comment.id === variables.commentId
              ? { ...comment, comment: variables.comment, updatedAt: new Date().toISOString() }
              : comment
          )
        }
      )
    },
    onError: (error) => {
      console.error('Failed to update student video comment:', error)
    }
  })
}
