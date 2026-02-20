import { useMemo } from 'react'
import { useClassData } from './useClassData'
import { useSubscriptionClass } from './useSubscriptionClass'
import { useSubscriptionStatus } from '@/services/query/useSubscriptionStatus'
import { useStudentClasses } from '@/services/query/useStudentClasses'

/**
 * Hook to determine the button text for the "Start Learning" button
 * @returns Object containing buttonText and isLoading
 */
export const useClassButtonText = () => {
  const {
    rawData: classData,
    isPending: isClassDataPending,
    organization,
    parentHeaders,
    classId
  } = useClassData()
  const { isSubscriptionClass } = useSubscriptionClass()

  // Check subscription status directly
  const { data: subscriptionStatusData, isPending: isPendingSubscription } = useSubscriptionStatus([
    organization,
    {
      headers: parentHeaders
    }
  ])

  // Get enrolled classes to check if user has progress
  const { data: enrolledClassesData, isPending: isPendingEnrolled } = useStudentClasses([
    organization,
    {
      page: 1,
      take: 100
    },
    {
      headers: parentHeaders
    }
  ])

  const isLoading = isClassDataPending || isPendingSubscription || isPendingEnrolled

  const buttonText = useMemo(() => {
    if (isLoading || !classData) {
      return 'Start Learning' // Default while loading
    }

    // If class is not in a subscription program, always show "Start Learning"
    if (!isSubscriptionClass) {
      return 'Start Learning'
    }

    // For subscription classes, check subscription status directly
    // The API returns { hasSubscription: boolean } directly
    const hasSubscription = subscriptionStatusData?.hasSubscription ?? false

    // If user doesn't have subscription, show "Subscribe Now"
    if (!hasSubscription) {
      return 'Subscribe Now'
    }

    // User has subscription - check if they have progress
    const hasProgress =
      enrolledClassesData?.rawData?.some((classItem: any) => classItem.id === classId) || false

    if (hasProgress) {
      return 'Continue Learning'
    }

    return 'Start Learning'
  }, [
    isLoading,
    classData,
    classId,
    isSubscriptionClass,
    subscriptionStatusData,
    enrolledClassesData
  ])

  return {
    buttonText,
    isLoading
  }
}
