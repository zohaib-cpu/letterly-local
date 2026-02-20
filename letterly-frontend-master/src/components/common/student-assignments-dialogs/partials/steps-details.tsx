import DetailsRow from '@/components/common/form/dialog-form/partials/details-row'
import { useStepsDetails } from '../hooks/useStepDetails'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../types'

export const StepsDetails = () => {
  // TODO: zmien podejscie - z tym stepsDetails.
  const {
    createdAt,
    dueDate,
    assignmentType,
    submissionStatusTypeName,
    assignmentOverallStatusDisplayText,
    maxRounds,
    round,
    feedbackDue,
    submissionAt,
    statusStyles
  } = useStepsDetails()
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { classTopic } = dialogData || {}

  // Defensive check: if critical data is missing, render minimal content
  if (!dialogData || !classTopic) {
    return (
      <div className="flex flex-wrap gap-4">
        <div className="text-sm text-muted-foreground">Loading assignment details...</div>
      </div>
    )
  }

  return (
    <>
      <div className="flex flex-wrap gap-4">
        <DetailsRow label="Lesson" value={classTopic.title || 'N/A'} />
        {assignmentType?.assignmentType && (
          <DetailsRow
            label="Assignment Type"
            value={assignmentType.assignmentType}
            type="badge"
            styles={{}}
          />
        )}
        {assignmentOverallStatusDisplayText && (
          <DetailsRow
            label="Status"
            value={assignmentOverallStatusDisplayText.toLowerCase()}
            type="badge"
            styles={{}}
          />
        )}
        {maxRounds && <DetailsRow label="Rounds" value={`${round} out of ${maxRounds}`} />}
      </div>
      <div className="flex flex-wrap gap-4">
        {createdAt && <DetailsRow label="Creation date" value={createdAt} type="date" />}
        {/* TODO: which date it is in API? */}
        {createdAt && <DetailsRow label="Assignment date" value={createdAt} type="date" />}
        {dueDate && <DetailsRow label="Assignment Due date" value={dueDate} type="date" />}
        {feedbackDue && <DetailsRow label="Feedback date" value={feedbackDue} type="date" />}
        {submissionAt && (
          <DetailsRow label="Last submission date" value={submissionAt} type="date" />
        )}
      </div>
    </>
  )
}
