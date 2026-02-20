import React from 'react'
import { FormSwitch } from '@/components/common/form/components/form-switch'
import { useFormContext, useWatch } from 'react-hook-form'
import { format } from 'date-fns'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../../types'

interface FormValues {
  plagiarismDetected: boolean
  plagiarizedDate: string | undefined
  feedbackComplete: boolean
}

interface FlagSwitchesProps {
  readOnly: boolean
}

const FlagSwitches: React.FC<FlagSwitchesProps> = ({ readOnly }) => {
  const { control, setValue } = useFormContext<FormValues>()
  const { dialogData } = useDialogContext<AssignmentsData>()

  const { assignmentStatus, maxRounds } = dialogData

  // @ts-expect-error - api type
  const currentRound = assignmentStatus.latestFeedback.submissionType.round
  const [plagiarismDetected, plagiarizedDate] = useWatch({
    control,
    name: ['plagiarismDetected', 'plagiarizedDate']
  })

  const handlePlagiarismChange = (value: boolean) => {
    setValue('plagiarismDetected', value, { shouldValidate: true })
    if (value) {
      setValue('plagiarizedDate', new Date().toISOString(), { shouldValidate: true })
      setValue('feedbackComplete', false, { shouldValidate: true })
    } else {
      setValue('plagiarizedDate', undefined, { shouldValidate: true })
    }
  }

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return ''
    return format(new Date(dateString), 'PPpp')
  }

  return (
    <div className="space-y-4">
      <div>
        <FormSwitch
          name="plagiarismDetected"
          label="Plagiarism detected"
          onChange={handlePlagiarismChange}
          disabled={readOnly}
        />
        {plagiarismDetected && (
          <div className="text-sm text-gray-500 mt-1">
            Detected on: {formatDate(plagiarizedDate)}
          </div>
        )}
      </div>
      <FormSwitch
        name="feedbackComplete"
        label="Feedback complete"
        disabled={plagiarismDetected || readOnly || maxRounds === currentRound}
      />
      <div></div>
    </div>
  )
}

export default FlagSwitches
