import { URL_PARAMS } from '../../../../data/url-params'
import { useParentChildDetails } from '../../../../hooks/useParentChildDetails'
import { useScope } from '../../../../hooks/useScope'
import { LESSON_STEPS } from './steps'
import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { AssignmentDto } from '@/services/LetterlyApi'

export const StudentLesson: React.FC<{
  data: AssignmentDto
  triggerButton?: React.ReactNode
  canOpen?: boolean // Optional prop to control whether dialog can be opened (prevents URL param auto-opening)
}> = (props) => {
  const { data, triggerButton, canOpen = true } = props
  const { parentHeaders } = useParentChildDetails()
  const { isParentScope, isAdminScope, isLetterlyAdministratorScope, isSuperAdministratorScope } =
    useScope()
  const isAnyAdmin = isAdminScope || isLetterlyAdministratorScope || isSuperAdministratorScope

  const params = canOpen
    ? [
        {
          name: URL_PARAMS.ASSIGNMENT_ID,
          value: `${data.id}`
        }
      ]
    : undefined // Don't pass params if assignment can't be opened to prevent auto-opening

  return (
    <DialogFormProvider
      steps={LESSON_STEPS}
      header={data.assignmentName}
      triggerButton={triggerButton}
      initialDialogData={{
        ...data,
        isParentScope,
        parentHeaders
      }}
      params={params}
      initialStep={0} // Lessons only have one step, always start at step 0
      showCloseInsteadOfPrevious={isAnyAdmin}
    />
  )
}
