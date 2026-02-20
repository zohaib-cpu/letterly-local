import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { getBadgeVariant } from '@/utils/get-badge-variant'
import { StudentDashboardDto } from '@/services/LetterlyApi'
import { format } from 'date-fns'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingClassBox } from '@/components/common/view-loading/view-loading-class-box'
import { Routes } from '../../../../../data/routes'

interface RecentlyCompletedProps {
  data: StudentDashboardDto['recentlyCompleted']
  error?: unknown
  isPending: boolean
  currentScope: string
}

export const RecentlyCompleted: React.FC<RecentlyCompletedProps> = ({
  data,
  isPending,
  error,
  currentScope
}) => {
  if (isPending) {
    return <ViewLoadingClassBox />
  }

  if (error) {
    return <ViewError error={error} />
  }

  if (!data.length) {
    return null
  }

  const latestCompleted = data[0]

  // @ts-expect-error - API type?
  const { assignment } = latestCompleted

  return (
    <div className="mt-6">
      <div className="flex justify-between items-center mb-4 gap-2">
        <h2 className="text-base font-bold">Recently Completed</h2>
        <Button variant="secondary" size="secondary">
          <Link href={`${currentScope}${Routes.ASSIGNMENTS}?page=1&assignmentProgress=%5B"4"%5D`}>
            See All Completed
          </Link>
        </Button>
      </div>
      <div className="bg-white rounded-lg p-4 shadow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-sm font-semibold">{assignment.assignmentName}</h3>
          <span className="text-xs text-gray-500">
            {format(new Date(latestCompleted.submissionAt), 'MM/dd/yy')}
          </span>
        </div>
        <p className="text-gray-600 mb-3 text-sm">
          Your coach has been notified. You now need to wait for feedback.
        </p>
        <div className="flex justify-end items-center gap-2">
          {/* TODO: co tu ma byc wyswietlone? - z design wynika, ze jakas labelka dotyczaca lekcji? */}
          {/* <Badge variant={getBadgeVariant(latestCompleted.course)}>{latestCompleted.course}</Badge> */}
          <Badge
            variant={getBadgeVariant(
              assignment.assignmentStatus.submissionStatusType.submissionStatusTypeName
            )}
          >
            {assignment.assignmentStatus.submissionStatusType.submissionStatusTypeName}
          </Badge>
        </div>
      </div>
    </div>
  )
}

export default RecentlyCompleted
