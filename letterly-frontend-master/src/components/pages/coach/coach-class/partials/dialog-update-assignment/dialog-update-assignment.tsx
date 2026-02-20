import DialogFormProvider from '../../../../../common/form/dialog-form/dialog-form'

import React from 'react'
import { AssignmentDto } from '../../../../../../services/LetterlyApi'
import { UPDATE_ASSIGNMENT_STEPS } from './steps'

export const DialogUpdateAssignment: React.FC<{ data: AssignmentDto }> = (props) => {
  const { data } = props

  return (
    <DialogFormProvider
      steps={UPDATE_ASSIGNMENT_STEPS}
      header={`${data.assignmentName} details`}
      initialDialogData={{
        ...data
      }}
    />
  )
}
