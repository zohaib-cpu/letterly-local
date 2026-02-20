import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/services/api'
import { useOrganization } from '@/hooks/useOrganization'

interface CreateVideoCommentData {
  classId: number
  classTopicId: number
  assignmentId: number
  submissionId: number
  studentId: number
  comment: string
  timestamp: number
  knowledgePointId?: number
}

export const useCreateVideoComment = () => {
  const { organization } = useOrganization()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateVideoCommentData) => {
      const response = await api.addVideoComment(
        data.submissionId,
        organization,
        data.classId,
        data.classTopicId,
        data.assignmentId,
        {
          comment: data.comment,
          timestamp: data.timestamp,
          knowledgePointId: data.knowledgePointId
        },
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
      console.error('Failed to create video comment:', error)
    }
  })
}
