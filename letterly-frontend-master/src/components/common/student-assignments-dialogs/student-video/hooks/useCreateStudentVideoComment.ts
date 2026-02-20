import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/services/api'
import { useOrganization } from '@/hooks/useOrganization'

interface CreateStudentVideoCommentData {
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

export const useCreateStudentVideoComment = () => {
  const { organization } = useOrganization()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateStudentVideoCommentData) => {
      const response = await api.addStudentVideoComment(
        data.submissionId.toString(),
        organization,
        data.classId,
        data.classTopicId,
        data.assignmentId,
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
        ]
      })
    },
    onError: (error) => {
      console.error('Failed to create student video comment:', error)
    }
  })
}
