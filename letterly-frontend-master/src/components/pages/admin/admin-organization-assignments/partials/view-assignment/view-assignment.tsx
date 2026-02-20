import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'

import React from 'react'
import { AssignmentDto } from 'services/LetterlyApi'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { VIEW_ASSIGNEMNT_STEPS } from './steps'

export const ViewAssignment: React.FC<{ data: AssignmentDto; children?: React.ReactNode }> = (
  props
) => {
  const { data, children } = props

  return (
    <DialogFormProvider
      steps={VIEW_ASSIGNEMNT_STEPS}
      header={data.assignmentName}
      triggerButton={
        children ? (
          children
        ) : (
          <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="cursor-pointer">
            View Assignment
          </DropdownMenuItem>
        )
      }
      initialDialogData={{
        ...data
      }}
    />
  )
}
