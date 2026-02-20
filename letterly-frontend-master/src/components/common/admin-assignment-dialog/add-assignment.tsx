import { Button } from '../../ui/button'
import DialogFormProvider from '../form/dialog-form/dialog-form'

import React from 'react'
import { AssignmentDto } from '@/services/LetterlyApi'
import { ASSIGNMENT_STEPS } from './steps'

export const AddAssignment: React.FC<{ data?: AssignmentDto }> = (props) => {
  const { data } = props

  return (
    <DialogFormProvider
      steps={ASSIGNMENT_STEPS({ isEdit: false })}
      header="Add new assignment"
      triggerButton={<Button className="ml-auto">+ Assignment</Button>}
      initialDialogData={{
        ...data
      }}
    />
  )
}
