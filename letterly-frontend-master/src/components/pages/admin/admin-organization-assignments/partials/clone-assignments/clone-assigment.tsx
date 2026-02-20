import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { AssignmentDto } from '@/services/LetterlyApi'
import { CLONE_ASSIGNMENT_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

export const CloneAssigment: React.FC<{ data: AssignmentDto }> = (props) => {
  const { data } = props

  return (
    <DialogFormProvider
      steps={CLONE_ASSIGNMENT_STEPS}
      header={`Clone ${data.assignmentName}`}
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="cursor-pointer">
          Clone Assignment
        </DropdownMenuItem>
      }
      initialDialogData={{
        ...data
      }}
    />
  )
}
