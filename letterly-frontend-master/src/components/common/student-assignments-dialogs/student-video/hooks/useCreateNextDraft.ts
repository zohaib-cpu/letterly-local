import { useState } from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'

interface CreateNextDraftParams {
  classId: number
  classTopicId: number
  assignmentId: number
  studentId: number
}

export const useCreateNextDraft = () => {
  const [isCreating, setIsCreating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()

  const createNextDraft = async (params: CreateNextDraftParams) => {
    setIsCreating(true)
    setError(null)

    try {
      const response = await fetch(
        `/api/${organization}/classes/${params.classId}/class-topics/${params.classTopicId}/assignments/${params.assignmentId}/submissions/create?studentId=${params.studentId}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...parentHeaders
          }
        }
      )

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`Failed to create next draft: ${errorText}`)
      }

      const result = await response.json()

      // Refresh the page to show the new draft tab
      window.location.reload()

      return result
    } catch (err: any) {
      setError(err.message || 'Failed to create next draft')
      throw err
    } finally {
      setIsCreating(false)
    }
  }

  return {
    createNextDraft,
    isCreating,
    error
  }
}
