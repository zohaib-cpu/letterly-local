import React from 'react'
import { useScope } from '@/hooks/useScope'
import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import { ViewError } from '@/components/common/view-error/view-error'
import { mergeKnowledgePoints } from '@/components/common/editor/utils/merge-knowledge-points'
import { AssignmentDto } from '@/services/LetterlyApi'
import { URL_PARAMS } from '@/data/url-params'
import { VIDEO_STEPS } from './steps'
import { VideoAssignmentsData } from '@/components/common/student-assignments-dialogs/types'

interface CoachVideoProps {
  data: AssignmentDto
  triggerButton?: React.ReactNode
}

export const CoachVideo: React.FC<CoachVideoProps> = (props) => {
  const { isAdminScope, isLetterlyAdministratorScope, isSuperAdministratorScope } = useScope()
  const isAnyAdmin = isAdminScope || isLetterlyAdministratorScope || isSuperAdministratorScope

  const { data: assignmentData, triggerButton } = props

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

  // Use knowledge points from assignment instead of global ones
  // @ts-expect-error - API type inconsistency: knowledgePointsGroups is array in runtime but typed as single object
  const assignmentKnowledgePoints = assignmentData.knowledgePointsGroups || []

  // Convert AssignmentDto to VideoAssignmentsData
  const videoAssignmentsData: VideoAssignmentsData = {
    ...assignmentData,
    knowledgePointsDataFetched: true,
    assignmentDataFetched: true,
    // Use assignment knowledge points instead of global
    globalKnowledgePoints: assignmentKnowledgePoints as any,
    mergedGlobalKnowledgePoints: mergeKnowledgePoints(assignmentKnowledgePoints),
    isParentScope: false,
    parentHeaders: {},
    recordedVideo: null,
    videoDuration: 0
  }

  return (
    <DialogFormProvider
      steps={VIDEO_STEPS}
      header={assignmentData.assignmentName}
      triggerButton={triggerButton}
      initialDialogData={videoAssignmentsData}
      params={params}
      initialStep={isAnyAdmin ? 1 : 0}
      showCloseInsteadOfPrevious={isAnyAdmin}
      hidePreviousButton={true}
      // For coach assignment dialogs, show a styled confirmation when closing via "X"
      confirmOnClose={!isAnyAdmin}
    />
  )
}
