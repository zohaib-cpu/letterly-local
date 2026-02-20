import DetailsRow from '@/components/common/form/dialog-form/partials/details-row'
import { AssignmentDto } from '@/services/LetterlyApi'
import { format } from 'date-fns'

interface AssignmentDetailsProps {
  assignmentData: AssignmentDto
}

export const AssignmentDetails = ({ assignmentData }: AssignmentDetailsProps) => {
  const {
    createdAt,
    assignmentType,
    maxRounds,
    classTopic,
    assignmentClassification,
    publishingAllowed,
    updatedAt,
    readingDifficultyLevel,
    rubricName,
    turnAroundTime
  } = assignmentData || {}

  return (
    <>
      <div className="flex flex-wrap gap-4">
        <DetailsRow label="Class" value={classTopic?.class?.className || 'Not specified'} />
        <DetailsRow label="Lesson" value={classTopic?.title || 'Not specified'} />
        <DetailsRow label="Publishing Allowed" value={publishingAllowed ? 'Yes' : 'No'} />
        <DetailsRow
          label="Reading Difficulty Level"
          value={readingDifficultyLevel?.description || 'Not specified'}
        />
        {rubricName && (
          <DetailsRow label="Rubric" value={rubricName?.rubricName || 'Not specified'} />
        )}
        <DetailsRow
          label="Turn Around Time"
          value={
            typeof turnAroundTime === 'number'
              ? `${turnAroundTime} hour${turnAroundTime === 1 ? '' : 's'}`
              : 'Not specified'
          }
        />

        {assignmentType?.assignmentType && (
          <DetailsRow
            label="Assignment Type"
            value={assignmentType?.assignmentType || 'Not specified'}
            type="badge"
            styles={{}}
          />
        )}
        {assignmentClassification?.assignmentType && (
          <DetailsRow
            label="Assignment Type"
            value={assignmentClassification?.assignmentType || 'Not specified'}
            type="badge"
            styles={{}}
          />
        )}
        {maxRounds && <DetailsRow label="Max Rounds" value={`${maxRounds}`} />}
        {createdAt && (
          <DetailsRow
            label="Created"
            value={`${format(new Date(createdAt), 'MM/dd/yy h:mm a')}`}
            className="whitespace-nowrap"
          />
        )}
        {updatedAt && (
          <DetailsRow
            label="Updated"
            value={`${format(new Date(updatedAt), 'MM/dd/yy h:mm a')}`}
            className="whitespace-nowrap"
          />
        )}
      </div>
    </>
  )
}
