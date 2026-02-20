import React from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { StudentDashboardDto } from '@/services/LetterlyApi'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingClassBox } from '@/components/common/view-loading/view-loading-class-box'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'
import { getBadgeVariant } from '@/utils/get-badge-variant'
import { Routes } from '../../../../../data/routes'
import { URL_PARAMS } from '../../../../../data/url-params'

interface FeedbackProps {
  data: StudentDashboardDto['feedback']
  error?: unknown
  isPending: boolean
  currentScope: string
}

const Feedback: React.FC<FeedbackProps> = ({ data, isPending, error, currentScope }) => {
  const latestFeedback = data[0]

  if (!latestFeedback) {
    return null
  }

  // @ts-expect-error -- api types
  const { assignment } = latestFeedback

  if (isPending) {
    return <ViewLoadingClassBox />
  }

  if (error) {
    return <ViewError error={error} />
  }

  if (!data.length) {
    return null
  }

  return (
    <div className="mt-6">
      <div className="flex justify-between items-center mb-4 gap-2">
        <h2 className="text-base font-bold">Feedback</h2>
        <Button variant="secondary" size="secondary">
          {/* Bad approach for filters - to be fixed */}
          <Link href={`${currentScope}${Routes.ASSIGNMENTS}?page=1&assignmentProgress=%5B"3"%5D`}>
            See All Feedbacks
          </Link>
        </Button>
      </div>
      <div className="bg-white rounded-lg p-4 shadow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-sm font-semibold">Lets start reading</h3>
          {assignment?.feedbackDue && (
            <span className="text-xs text-gray-500">
              {format(new Date(assignment.feedbackDue), 'MM/dd/yy')}
            </span>
          )}
        </div>
        <p className="text-gray-600 mb-3 text-sm">
          You received new feedback on your assignment from you coach.
        </p>
        <div className="flex justify-between items-center">
          {assignment.feedbackKnowledgePoints?.length > 0 && (
            <span className="text-xs text-gray-500">
              {assignment.feedbackKnowledgePoints?.length} comments
            </span>
          )}
          <div className="flex items-center gap-2">
            <Badge
              variant={getBadgeVariant(
                assignment.assignmentStatus.submissionStatusType.submissionStatusTypeName
              )}
            >
              {assignment.assignmentStatus.submissionStatusType.submissionStatusTypeName}
            </Badge>
            <Button variant="secondary" size="secondary">
              <Link
                href={`${currentScope}${Routes.ASSIGNMENTS}?${URL_PARAMS.SEARCH}=${assignment.assignmentName}`}
              >
                Let&lsquo;s Go
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Feedback
