import React from 'react'
import { BtnBuyCourse } from '../../../../../common/dialogs/dialog-course-buyout/partials/btn-buy-course'
import { TableCourses } from './partials/table-courses'
export const CoursesTab = () => {
  return (
    <>
      <div className="flex justify-end">
        <BtnBuyCourse />
      </div>
      <TableCourses />
    </>
  )
}
