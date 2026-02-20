import { useSearchParams } from 'next/navigation'
import { URL_PARAMS } from '../data/url-params'

export const useParentStudentId = () => {
  const searchParams = useSearchParams()
  const studentId = searchParams.get(URL_PARAMS.STUDENT_ID)
  const parentHeaders = studentId ? { 'x-parent-student-id': studentId } : {}

  return { studentId, parentHeaders }
}
