import { useSearchParams } from 'next/navigation'

export function useClassId(): { classId: number } {
  const searchParams = useSearchParams()
  const classId = searchParams.get('classId')

  return {
    classId: Number(classId)
  }
}
