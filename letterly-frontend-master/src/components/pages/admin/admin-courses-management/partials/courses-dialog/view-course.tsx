import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { CourseDto } from '@/services/LetterlyApi'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { VIEW_COURSE_STEPS } from './steps'

export const ViewCourse: React.FC<CourseDto> = (data) => {
  return (
    <DialogFormProvider
      steps={VIEW_COURSE_STEPS()}
      header={`${data.courseName} course`}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="cursor-pointer">
          View course
        </DropdownMenuItem>
      }
      initialDialogData={{ ...data }}
    />
  )
}
