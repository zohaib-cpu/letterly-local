import { VIDEO_STEPS } from '@/components/common/student-assignments-dialogs/student-video/steps'
import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { AssignmentDto } from 'services/LetterlyApi'
import { URL_PARAMS } from '../../../../data/url-params'
import { useParentChildDetails } from '../../../../hooks/useParentChildDetails'
import { useScope } from '../../../../hooks/useScope'

export const StudentVideo: React.FC<{
  data: AssignmentDto
  triggerButton?: React.ReactNode
  canOpen?: boolean // Optional prop to control whether dialog can be opened (prevents URL param auto-opening)
  initialStep?: number // Optional prop to override the initial step
}> = (props) => {
  const { data, triggerButton, canOpen = true, initialStep: propInitialStep } = props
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
      steps={VIDEO_STEPS}
      header={data.assignmentName}
      triggerButton={triggerButton}
      initialDialogData={{
        ...data,
        isParentScope,
        parentHeaders,
        knowledgePointsDataFetched: false,
        assignmentDataFetched: false
      }}
      params={params}
      initialStep={propInitialStep !== undefined ? propInitialStep : isAnyAdmin ? 1 : 0}
      showCloseInsteadOfPrevious={isAnyAdmin}
      hidePreviousButton={true}
      // For student assignment dialogs, show a styled confirmation when closing via "X"
      confirmOnClose={!isAnyAdmin}
    />
  )
}
