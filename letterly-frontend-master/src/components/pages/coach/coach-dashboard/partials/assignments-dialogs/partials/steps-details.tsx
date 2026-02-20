import DetailsRow from '@/components/common/form/dialog-form/partials/details-row'
import { useStepsDetails } from '../hooks/useStepDetails'

export const StepsDetails = () => {
  const {
    createdAt,
    dueDate,
    assignmentType,
    submissionStatusTypeName,
    maxRounds,
    round,
    feedbackDue,
    submissionAt,
    classTopic,
    statusStyles
  } = useStepsDetails()

  return (
    <>
      <div className="flex flex-wrap gap-4">
        <DetailsRow label="Lesson" value={classTopic.title} />
        {assignmentType.assignmentType && (
          <DetailsRow
            label="Assignment Type"
            value={assignmentType.assignmentType}
            type="badge"
            styles={{}}
          />
        )}
        {submissionStatusTypeName && (
          <DetailsRow
            label="Status"
            value={submissionStatusTypeName}
            type="badge"
            styles={statusStyles}
          />
        )}
        {maxRounds && <DetailsRow label="Rounds" value={`${round} out of ${maxRounds}`} />}
      </div>
      <div className="flex flex-wrap gap-4">
        {createdAt && <DetailsRow label="Creation date" value={createdAt} type="date" />}
        {/* TODO: which date it is in API? */}
        <DetailsRow label="Assignment date" value={createdAt} type="date" />
        {dueDate && <DetailsRow label="Assignment Due date" value={dueDate} type="date" />}
        {feedbackDue && <DetailsRow label="Feedback date" value={feedbackDue} type="date" />}
        {submissionAt && (
          <DetailsRow label="Last submission date" value={submissionAt} type="date" />
        )}
      </div>
    </>
  )
}
