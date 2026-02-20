import React, { useMemo } from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'
import { useScope } from '@/hooks/useScope'
import { useStudentClasses } from '@/services/query/useStudentClasses'
import { useStudentSubscriptionClasses } from '@/services/query/useStudentSubscriptionClasses'
import { ViewLoadingClasses } from '@/components/common/view-loading/view-loading-classes'
import { ViewError } from '@/components/common/view-error/view-error'
import ClassBox from '@/components/common/class-box/class-box'
import { FiltersContextValue } from '@/context/filters/types'
import { ClassDto } from '@/services/LetterlyApi'

export const ClassBoxes: React.FC<FiltersContextValue> = (props) => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { isParentScope, currentScope } = useScope()

  // Fetch enrolled classes (for Bootcamp section - classes user has access to)
  // Using max allowed take value (100) - if more classes exist, they won't be shown
  const {
    data: enrolledClassesData,
    isPending: isPendingEnrolled,
    isError: isErrorEnrolled,
    error: errorEnrolled
  } = useStudentClasses([
    organization,
    {
      page: 1,
      take: 100 // Max allowed by backend validation
    },
    {
      headers: parentHeaders
    }
  ])

  // Fetch all classes in subscription programs (regardless of enrollment)
  // Using max allowed take value (100) - if more classes exist, they won't be shown
  const {
    data: subscriptionClassesData,
    isPending: isPendingSubscription,
    isError: isErrorSubscription,
    error: errorSubscription
  } = useStudentSubscriptionClasses([
    organization,
    {
      page: 1,
      take: 100 // Max allowed by backend validation
    },
    {
      headers: parentHeaders
    }
  ])

  // Optimized: Use isSubscriptionProgram field from class data instead of checking classCourses
  // This eliminates the need to iterate through classCourses array and check program subscription
  const isInSubscriptionProgram = (classItem: ClassDto): boolean => {
    return classItem.isSubscriptionProgram ?? false
  }

  // Separate classes into Bootcamp and Subscription sections
  const { bootcampClasses, subscriptionClasses } = useMemo(() => {
    const enrolledClasses = enrolledClassesData?.rawData || []
    const subscriptionProgramClasses = subscriptionClassesData?.rawData || []

    // Bootcamp: classes NOT in subscription programs that user has enrolled in
    const bootcamp = enrolledClasses.filter((classItem) => !isInSubscriptionProgram(classItem))

    // Subscription: ALL classes in subscription programs (from the subscription endpoint)
    const subscription = subscriptionProgramClasses

    return {
      bootcampClasses: bootcamp,
      subscriptionClasses: subscription
    }
  }, [enrolledClassesData, subscriptionClassesData])

  if (isPendingEnrolled || isPendingSubscription) {
    return <ViewLoadingClasses itemsCount={12} />
  }

  if (isErrorEnrolled || isErrorSubscription) {
    return <ViewError error={errorEnrolled || errorSubscription} />
  }

  const hasAnyClasses = bootcampClasses.length > 0 || subscriptionClasses.length > 0

  if (!hasAnyClasses && enrolledClassesData?.isEmpty) {
    return (
      <section className="space-y-6">
        <h1 className="text-3xl font-medium">All Classes</h1>
        <div className="text-center py-8 text-muted-foreground">No classes available.</div>
      </section>
    )
  }

  return (
    <div className="space-y-8">
      {/* Subscription Section */}
      {subscriptionClasses.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Subscription</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
            {subscriptionClasses.map((classItem) => (
              <ClassBox
                currentScope={currentScope}
                isButtonDisabled={isParentScope}
                key={classItem.id}
                {...classItem}
              />
            ))}
          </div>
        </section>
      )}

      {/* Bootcamp Section */}
      {bootcampClasses.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Bootcamp</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
            {bootcampClasses.map((classItem) => (
              <ClassBox
                currentScope={currentScope}
                isButtonDisabled={isParentScope}
                key={classItem.id}
                {...classItem}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
