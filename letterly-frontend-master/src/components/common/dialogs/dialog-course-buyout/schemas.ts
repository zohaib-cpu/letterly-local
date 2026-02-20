import * as yup from 'yup'
import { FORM_FIELD } from './consts'
import { CoursesModelData } from '@/components/common/dialogs/dialog-course-buyout/types'
import { API_CLASS_COURSE_TYPE } from '@/data/class-course-type'

export const STEP_COURSE_SELECTION_SCHEMA = yup.object().shape({
  [FORM_FIELD.COURSES]: yup
    .mixed<CoursesModelData[]>()
    .test('course-selection-validation', (courses, context: any) => {
      const hasSelectedCourse = courses?.some((course) => course.selected && !course.paid) ?? false

      if (!hasSelectedCourse) {
        return context.createError({
          message: 'Please select at least one course'
        })
      }

      const invalidSelections = courses?.filter((course) => {
        if (!course.selected || course.paid) return false

        const isSelectOne = course.classSelector === API_CLASS_COURSE_TYPE.SELECT_ONE
        const isSelectOneOrMore = course.classSelector === API_CLASS_COURSE_TYPE.SELECT_ONE_OR_MORE

        if (isSelectOne || isSelectOneOrMore) {
          const selectedClassCourses =
            course.classCourses?.filter((course) => course.selected)?.length ?? 0

          return selectedClassCourses === 0
        }

        return false
      })

      if (invalidSelections && invalidSelections?.length > 0) {
        const courseNames = invalidSelections?.map((course) => course.courseName).join(', ')
        return context.createError({
          message: `Please select at least one class for the following courses: ${courseNames}`
        })
      }

      return true
    })
})
