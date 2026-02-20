import React from 'react'
import { InnerStudentsTabs } from './partials/inner-students-tab'
import { AddNewStudent } from './partials/new-student-dialog/add-new-student'

export const StudentsTab = () => {
  return (
    <>
      <div className="flex gap-4 justify-end">
        <AddNewStudent />
      </div>
      <InnerStudentsTabs />
    </>
  )
}
