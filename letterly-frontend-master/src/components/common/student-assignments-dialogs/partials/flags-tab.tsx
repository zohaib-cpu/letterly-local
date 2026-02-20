import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { SubmissionDto } from '@/services/LetterlyApi'
import { cn } from '@/utils/cn'
import { format } from 'date-fns'
import { usePublishingDenied } from '../student-essay/hooks/usePublishingDenied'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../types'
import { useScope } from '@/hooks/useScope'
import React from 'react'

interface FlagsTabProps {
  data: SubmissionDto
}

export const FlagsTab: React.FC<FlagsTabProps> = ({ data }) => {
  const {
    plagiarized,
    feedbackComplete,
    readyToBePublished,
    readyToBePublishedAt,
    published,
    publishedAt,
    id,
    publishingDenied: publishingDeniedFlag,
    publishingDeniedAt
  } = data
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { class: classData, classTopic, id: assignmentId } = dialogData
  const { isAdminScope, isCoachScope, isLetterlyAdministratorScope, isSuperAdministratorScope } =
    useScope()
  const isEvaluatorMode =
    isAdminScope || isCoachScope || isLetterlyAdministratorScope || isSuperAdministratorScope

  const { handleDisagree, handleAgree, publishingDenied } = usePublishingDenied(
    id,
    assignmentId,
    classData?.id || 0,
    classTopic?.id || 0,
    isEvaluatorMode
  )

  return (
    <Card className="bg-gray-50 py-6 px-4 mt-6 space-y-4">
      <p
        className={cn('text-xs font-bold', {
          'text-others-red': plagiarized
        })}
      >
        Plagiarism detected: <span className="font-normal">{plagiarized ? 'Yes' : 'No'}</span>
      </p>
      {feedbackComplete && (
        <p className="text-xs font-bold">
          Feedback complete: <span className="font-normal">Yes</span>
        </p>
      )}
      {readyToBePublished && (
        <React.Fragment>
          <p className="text-xs font-bold">
            Recommended for publication:
            <span className="font-normal">
              {' '}
              {readyToBePublishedAt && format(new Date(readyToBePublishedAt), 'MMMM d, yyyy')}
            </span>
          </p>
          {published && (
            <p className="text-xs font-bold">
              Published:
              {publishedAt && format(new Date(publishedAt), 'MMMM d, yyyy')}
            </p>
          )}
          {publishingDeniedFlag !== null && (
            <p className="text-xs font-bold">
              {publishingDeniedFlag ? 'Publishing Denied: ' : 'Publishing Allowed: '}
              {publishingDeniedAt && format(new Date(publishingDeniedAt), 'MMMM d, yyyy')}
            </p>
          )}
          {(published === false || published === null) && publishingDeniedFlag === null && (
            <React.Fragment>
              <p className="text-xs">
                {isEvaluatorMode
                  ? 'Allow the student to publish their work?'
                  : 'Do you want to publish your work?'}
              </p>
              <div className="flex gap-4">
                <Button
                  variant="outlined"
                  type="button"
                  onClick={handleDisagree}
                  disabled={publishingDenied.isPending}
                >
                  Disagree
                </Button>
                <Button type="button" onClick={handleAgree} disabled={publishingDenied.isPending}>
                  Agree
                </Button>
              </div>
            </React.Fragment>
          )}
        </React.Fragment>
      )}
    </Card>
  )
}
