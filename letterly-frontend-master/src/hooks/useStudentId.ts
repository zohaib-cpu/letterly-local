import { URL_PARAMS } from '@/data/url-params'
import { useSearchParams } from 'next/navigation'

export function useStudentId(): { studentId: number } {
  const searchParams = useSearchParams()
  const studentId = searchParams.get(URL_PARAMS.STUDENT_ID)

  return {
    studentId: Number(studentId)
  }
}
