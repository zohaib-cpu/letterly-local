import React from 'react'
import { BtnBuyCourse } from '../../../../../../common/dialogs/dialog-course-buyout/partials/btn-buy-course'
import { TableCourses } from '../../courses-tab/partials/table-courses'

export const SpecificStudentCourses: React.FC = () => {
  return (
    <>
      <div className="flex gap-4 justify-end">
        <BtnBuyCourse />
      </div>
      <TableCourses />
    </>
  )
}
