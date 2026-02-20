import { useWatch, useFormContext } from 'react-hook-form'
import { useInfiniteAdminCourses } from '@/services/infiniteQuery/useInfiniteAdminCourses'
import { useOrganization } from '@/hooks/useOrganization'
import { useMemo } from 'react'
import { FORM_FIELD } from '../consts'
import { Option } from '@/components/common/form/components/form-select'

/**
 * Hook to detect if the class is subscription or bootcamp based on selected courses.
 * Must be used within a FormProvider context to access form state.
 * @returns Object with isSubscriptionClass, isBootcampClass, and selectedCoursesDetails
 */
export const useClassTypeDetection = () => {
  const { organization } = useOrganization()
  const form = useFormContext()
  // Changed from array to single Option - previous multi-select code commented out below
  const selectedCourse = useWatch({ control: form.control, name: FORM_FIELD.CLASS_COURSES }) as
    | Option
    | undefined
    | null
  // Previous multi-select code (commented out):
  // const selectedCourses = useWatch({ control: form.control, name: FORM_FIELD.CLASS_COURSES }) as
  //   | Option[]
  //   | undefined
  //   | null

  // Fetch all courses to find the selected one and check its program subscription status
  const { data: coursesData } = useInfiniteAdminCourses([
    organization,
    {
      take: 100 // Get enough courses to find the selected one
    },
    {}
  ])

  const selectedCourseDetails = useMemo(() => {
    if (!selectedCourse?.value || !coursesData?.pages) {
      return null
    }

    const courseId = Number(selectedCourse.value)

    // Find the selected course in the cached data
    for (const page of coursesData.pages) {
      const courses = page.rawData?.data || []
      const foundCourse = courses.find((course) => course.id === courseId)
      if (foundCourse) {
        return foundCourse
      }
    }

    return null
  }, [selectedCourse, coursesData])

  // Previous multi-select code (commented out):
  // const selectedCoursesDetails = useMemo(() => {
  //   if (!selectedCourses || selectedCourses.length === 0 || !coursesData?.pages) {
  //     return []
  //   }
  //
  //   const courseIds = selectedCourses
  //     .filter((course) => course?.value !== undefined && course?.value !== null)
  //     .map((course) => Number(course.value))
  //
  //   if (courseIds.length === 0) {
  //     return []
  //   }
  //
  //   // Find all selected courses in the cached data
  //   const foundCourses: any[] = []
  //   for (const page of coursesData.pages) {
  //     const courses = page.rawData?.data || []
  //     for (const course of courses) {
  //       if (courseIds.includes(course.id)) {
  //         foundCourses.push(course)
  //       }
  //     }
  //   }
  //
  //   return foundCourses
  // }, [selectedCourses, coursesData])

  // Determine class type: if the course's program has subscription === true, class is subscription
  const isSubscriptionClass = useMemo(() => {
    if (!selectedCourseDetails) {
      return false // Default to bootcamp if no course selected
    }
    return selectedCourseDetails.program?.subscription === true
  }, [selectedCourseDetails])

  const isBootcampClass = !isSubscriptionClass

  return {
    isSubscriptionClass,
    isBootcampClass,
    selectedCourseDetails // Changed from selectedCoursesDetails (array) to selectedCourseDetails (single)
    // Previous return (commented out):
    // selectedCoursesDetails
  }
}
