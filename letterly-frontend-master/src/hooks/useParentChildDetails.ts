import { useParams } from 'next/navigation'
import { useScope } from './useScope'

export function useParentChildDetails() {
  const { isParentScope } = useScope()
  const params = useParams<{
    childDetails?: string
    organization: string
  }>()

  const childDetails = params.childDetails || ''
  if (!childDetails.includes('.')) {
    return {
      studentName: '',
      studentId: null,
      isParentChildScope: false
    }
  }

  const [studentName, studentId] = childDetails.split('.')
  const parentHeaders = studentId ? { 'x-parent-student-id': studentId } : {}

  return {
    studentName,
    studentId,
    parentHeaders,
    isParentChildScope: isParentScope ? true : false
  }
}
