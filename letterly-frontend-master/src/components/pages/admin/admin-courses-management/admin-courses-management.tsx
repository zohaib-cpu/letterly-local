'use client'

import { TableCourses } from './partials/table-courses'
import { AddCourse } from './partials/courses-dialog/add-course'
import { CoursesProvider } from './partials/courses-context'
import { CoursesBanner } from './partials/courses-banner'

// TODO: banner should have program selector
export const AdminCoursesManagement = () => {
  return (
    <CoursesProvider>
      <CoursesBanner />
      <AddCourse />
      <TableCourses />
    </CoursesProvider>
  )
}
