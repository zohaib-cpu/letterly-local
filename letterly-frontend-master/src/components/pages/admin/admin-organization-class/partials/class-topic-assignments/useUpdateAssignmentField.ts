import { useUpdateAssignment } from '@/services/mutation/useUpdateAssignment'
import { useOrganization } from '@/hooks/useOrganization'
import { useClassId } from '@/hooks/useClassId'
import { useToasts } from '@/context/toast-provider'
import { queryClient } from '@/lib/query-client'
import { QUERY_KEY } from '@/data/tanstack-key'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { AssignmentDto } from '@/services/LetterlyApi'
import { useQueryClient } from '@tanstack/react-query'

interface UpdateAssignmentFieldParams {
  assignment: AssignmentDto
  field: 'dueDate' | 'active'
  value: string | boolean
}

interface PreviousData {
  queryKey: unknown[]
  data: unknown
}

export const useUpdateAssignmentField = () => {
  const { organization } = useOrganization()
  const { classId } = useClassId()
  const { addErrorToast, addSuccessToast } = useToasts()
  const queryClientInstance = useQueryClient()
  const updateAssignment = useUpdateAssignment({
    onMutate: async (variables) => {
      const [assignmentId, , , classTopicId, updateData] = variables
      const field = updateData.dueDate !== undefined ? 'dueDate' : 'active'
      const newValue = updateData.dueDate !== undefined ? updateData.dueDate : updateData.active

      // Cancel any outgoing refetches
      await queryClientInstance.cancelQueries({
        queryKey: [QUERY_KEY.ADMIN_ASSIGMENTS, organization, classId, classTopicId]
      })

      // Snapshot the previous value
      const previousQueries: PreviousData[] = []

      // Find all queries that match this assignment
      const queries = queryClientInstance.getQueriesData({
        predicate: (query) => {
          const key = query.queryKey
          return (
            key[0] === QUERY_KEY.ADMIN_ASSIGMENTS &&
            key[1] === organization &&
            key[2] === classId &&
            key[3] === classTopicId
          )
        }
      })

      queries.forEach(([queryKey, oldData]) => {
        if (!oldData) return

        previousQueries.push({ queryKey, data: oldData })

        // Optimistically update the cache
        queryClientInstance.setQueryData(queryKey, (old: any) => {
          if (!old?.rawData?.data) return old

          // Update the raw data structure
          const updatedRawData = {
            ...old.rawData,
            data: old.rawData.data.map((assignment: AssignmentDto) =>
              assignment.id === assignmentId
                ? {
                    ...assignment,
                    ...(field === 'dueDate' && { dueDate: newValue as string }),
                    ...(field === 'active' && { active: newValue as boolean })
                  }
                : assignment
            )
          }

          // Create new model instance with updated data
          // Access the resource from the model instance
          const resource = (old as any).resource || { data: old.rawData }
          return new (old.constructor as any)({
            ...resource,
            data: updatedRawData
          })
        })
      })

      return { previousQueries }
    },
    onError: (error, variables, context) => {
      // Rollback on error
      if (context?.previousQueries) {
        context.previousQueries.forEach(({ queryKey, data }) => {
          queryClientInstance.setQueryData(queryKey, data)
        })
      }

      const field = variables[4].dueDate !== undefined ? 'Due date' : 'Active'
      addErrorToast(`Failed to update ${field.toLowerCase()}. ${catchAxiosError(error)}`)
    },
    onSuccess: (data, variables) => {
      const field = variables[4].dueDate !== undefined ? 'Due date' : 'Active'
      addSuccessToast(`${field} has been successfully updated.`)
    },
    onSettled: (data, error, variables) => {
      const [, , , classTopicId] = variables
      // Invalidate to refetch and ensure consistency
      queryClientInstance.invalidateQueries({
        queryKey: [QUERY_KEY.ADMIN_ASSIGMENTS, organization, classId, classTopicId]
      })
      queryClientInstance.invalidateQueries({
        queryKey: [QUERY_KEY.ADMIN_ASSIGNMENT_BY_ID, String(variables[0])]
      })
      queryClientInstance.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_GLOBAL_ASSIGNMENTS] })
    }
  })

  const updateField = async ({ assignment, field, value }: UpdateAssignmentFieldParams) => {
    const classTopicId = assignment.classTopic.id
    const assignmentId = assignment.id

    const updateData: { dueDate?: string; active?: boolean } = {}
    if (field === 'dueDate') {
      updateData.dueDate = value as string
    } else if (field === 'active') {
      updateData.active = value as boolean
    }

    await updateAssignment.mutateAsync([
      assignmentId,
      organization,
      classId,
      classTopicId,
      updateData
    ])
  }

  return {
    updateField,
    isPending: updateAssignment.isPending
  }
}
