import { ESSAY_STEPS } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/coach-essay/steps'
import DialogFormProvider from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { AssignmentDto, KnowledgePointGroupedDto } from 'services/LetterlyApi'
import { URL_PARAMS } from '@/data/url-params'
import { useKnowledgePointsGlobal } from '@/services/query/useKnowledgePointsGlobal'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewError } from '@/components/common/view-error/view-error'
import { Skeleton } from '@/components/ui/skeleton'
import { mergeKnowledgePoints } from '@/components/common/editor/utils/merge-knowledge-points'
import { useScope } from '@/hooks/useScope'

interface CoachEssayProps {
  data: AssignmentDto
  triggerButton?: React.ReactNode
}

export const CoachEssay: React.FC<CoachEssayProps> = (props) => {
  const { organization } = useOrganization()
  const { data: assignmentData, triggerButton } = props
  const { isAdminScope, isLetterlyAdministratorScope, isSuperAdministratorScope } = useScope()
  const isAnyAdmin = isAdminScope || isLetterlyAdministratorScope || isSuperAdministratorScope
  const {
    data: globalKnowledgePoints,
    isPending,
    isError,
    error
  } = useKnowledgePointsGlobal([organization])

  const assignmentId = assignmentData.id
  const assignmentStudentId = assignmentData.assignmentStatus?.user?.id

  // Handle missing assignment status or user data
  if (!assignmentStudentId) {
    return (
      <ViewError
        error={new Error('Unable to load assignment data. Missing student information.')}
      />
    )
  }

  const params = [
    {
      name: URL_PARAMS.ASSIGNMENT_ID,
      value: `${assignmentId}&${URL_PARAMS.STUDENT_ID}=${assignmentStudentId}`
    }
  ]

  if (isPending) {
    return <Skeleton className="w-full h-8" />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  return (
    <DialogFormProvider
      steps={ESSAY_STEPS}
      header={assignmentData.assignmentName}
      triggerButton={triggerButton}
      initialDialogData={{
        ...assignmentData,
        mergedGlobalKnowledgePoints: mergeKnowledgePoints(
          globalKnowledgePoints.rawData as unknown as KnowledgePointGroupedDto
        )
      }}
      params={params}
      initialStep={isAnyAdmin ? 1 : 0}
      showCloseInsteadOfPrevious={isAnyAdmin}
      // For coach assignment dialogs, show a styled confirmation when closing via "X"
      confirmOnClose={!isAnyAdmin}
    />
  )
}
