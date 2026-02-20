import { useMemo } from 'react'
import { useClass } from '@/services/query/useClass'
import { useClassId } from '@/hooks/useClassId'
import { useOrganization } from '@/hooks/useOrganization'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'

/**
 * Hook to check if the current class is in a subscription program
 * @returns Object containing isSubscriptionClass, isClassDataPending, and hasClassData
 */
export const useSubscriptionClass = () => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { classId } = useClassId()

  // Get class data to check if it's in a subscription program
  const { data: classData, isPending: isClassDataPending } = useClass([
    classId,
    organization,
    {
      headers: parentHeaders
    }
  ])

  // Optimized: Use isSubscriptionProgram field from API response instead of checking classCourses
  // This eliminates the need to iterate through classCourses array and check program subscription
  const isSubscriptionClass = useMemo(() => {
    // If class data is still loading, assume it might be a subscription class to be safe
    if (isClassDataPending || !classData?.rawData) {
      return true // Conservative: assume subscription class until we know otherwise
    }
    // Use the isSubscriptionProgram field directly from the API response
    return classData.rawData.isSubscriptionProgram ?? false
  }, [classData, isClassDataPending])

  const hasClassData = !!classData?.rawData

  return {
    isSubscriptionClass,
    isClassDataPending,
    hasClassData
  }
}
