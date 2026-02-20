import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { CourseDto } from '@/services/LetterlyApi'
import { COURSE_STEPS } from './steps'

interface EditCourseProps {
  data: CourseDto
}

export const EditCourse: React.FC<EditCourseProps> = ({ data }) => {
  const { courseName } = data

  return (
    <DialogFormProvider
      steps={COURSE_STEPS({ isEdit: true })}
      header={`Edit '${courseName}' course`}
      triggerButton={<DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit</DropdownMenuItem>}
      initialDialogData={data}
    />
  )
}
