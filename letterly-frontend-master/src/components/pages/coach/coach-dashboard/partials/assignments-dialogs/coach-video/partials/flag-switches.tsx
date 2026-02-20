import React from 'react'
import { FormSwitch } from '@/components/common/form/components/form-switch'
import { useFormContext, useWatch } from 'react-hook-form'
import { format } from 'date-fns'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { VideoAssignmentsData } from '@/components/common/student-assignments-dialogs/types'

interface FormValues {
  plagiarismDetected: boolean
  plagiarizedDate: string | undefined
  feedbackComplete: boolean
  recommendedForPublication: boolean
  readyToBePublishedAt: string | undefined
}

interface FlagSwitchesProps {
  readOnly: boolean
}

const FlagSwitches: React.FC<FlagSwitchesProps> = ({ readOnly }) => {
  const { dialogData } = useDialogContext<VideoAssignmentsData>()
  const { publishingAllowed, assignmentStatus, maxRounds } = dialogData

  // @ts-expect-error - api type
  const currentRound = assignmentStatus?.latestFeedback?.submissionType?.round

  const { control, setValue } = useFormContext<FormValues>()
  const [
    plagiarismDetected,
    plagiarizedDate,
    recommendedForPublication,
    readyToBePublishedAt,
    feedbackComplete
  ] = useWatch({
    control,
    name: [
      'plagiarismDetected',
      'plagiarizedDate',
      'recommendedForPublication',
      'readyToBePublishedAt',
      'feedbackComplete'
    ]
  })

  const handlePlagiarismChange = (value: boolean) => {
    setValue('plagiarismDetected', value, { shouldValidate: true })
    if (value) {
      setValue('plagiarizedDate', new Date().toISOString(), { shouldValidate: true })
      setValue('recommendedForPublication', false, { shouldValidate: true })
      setValue('readyToBePublishedAt', undefined, { shouldValidate: true })
    } else {
      setValue('plagiarizedDate', undefined, { shouldValidate: true })
    }
  }

  const handleRecommendationChange = (value: boolean) => {
    setValue('recommendedForPublication', value, { shouldValidate: true })
    if (value) {
      setValue('readyToBePublishedAt', new Date().toISOString(), { shouldValidate: true })
    } else {
      setValue('readyToBePublishedAt', undefined, { shouldValidate: true })
    }
  }

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return ''
    return format(new Date(dateString), 'PPpp')
  }

  // When feedbackComplete is true, all fields should be disabled
  const isFeedbackComplete = feedbackComplete === true

  return (
    <div className="space-y-4">
      <div>
        <FormSwitch
          name="plagiarismDetected"
          label="Plagiarism detected"
          control={control}
          onChange={handlePlagiarismChange}
          disabled={readOnly || isFeedbackComplete}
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
        control={control}
        disabled={
          plagiarismDetected || readOnly || maxRounds === currentRound || isFeedbackComplete
        }
      />
      <div>
        <FormSwitch
          name="recommendedForPublication"
          label="Recommended for publication"
          control={control}
          disabled={plagiarismDetected || readOnly || isFeedbackComplete}
          onChange={handleRecommendationChange}
        />
        {recommendedForPublication && (
          <div className="text-sm text-gray-500 mt-1">
            Ready on: {formatDate(readyToBePublishedAt)}
          </div>
        )}
      </div>
    </div>
  )
}

export default FlagSwitches
