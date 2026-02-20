import { CoursesModelData } from './types'

export const calculateSelectedCoursesTotal = (courses: CoursesModelData[]): number => {
  return courses.reduce((total, course) => {
    let courseTotal = 0

    if (course.selected && !course.paid) {
      courseTotal += course.cartCostUSD
    }

    if (course.subCourses && course.subCourses.length > 0) {
      courseTotal += calculateSelectedCoursesTotal(course.subCourses)
    }

    return total + courseTotal
  }, 0)
}
