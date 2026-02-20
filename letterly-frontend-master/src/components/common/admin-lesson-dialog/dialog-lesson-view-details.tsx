import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { LESSON_DETAILS_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { ClassTopicDto } from '@/services/LetterlyApi'

export const DialogLessonViewDetails: React.FC<{ data: ClassTopicDto }> = ({ data }) => {
  return (
    <DialogFormProvider
      steps={LESSON_DETAILS_STEPS}
      header={data.title}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Lesson Details</DropdownMenuItem>
      }
      initialDialogData={data}
    />
  )
}
