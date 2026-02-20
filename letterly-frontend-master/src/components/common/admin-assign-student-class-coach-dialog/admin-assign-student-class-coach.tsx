import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { ADMIN_ASSIGN_STUDENT_CLASS_COACH_STEPS } from './steps'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { AdminAssignStudentClassCoachProps } from './types'

export const AdminAssignStudentClassCoach: React.FC<AdminAssignStudentClassCoachProps> = ({
  studentId
}) => {
  return (
    <DialogFormProvider
      steps={ADMIN_ASSIGN_STUDENT_CLASS_COACH_STEPS()}
      header="Assign student class coach"
      triggerButton={
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          Assign Student Class Coach
        </DropdownMenuItem>
      }
      initialDialogData={{ studentId: studentId }}
    />
  )
}
