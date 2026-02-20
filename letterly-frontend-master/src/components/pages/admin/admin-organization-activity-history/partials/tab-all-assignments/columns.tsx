import { ColumnDef } from '@tanstack/react-table'

import React from 'react'
import { format } from 'date-fns'
import { getBadgeVariant } from '@/utils/get-badge-variant'
import { Badge } from '@/components/ui/badge'
import { AdminAssignmentOverviewModal } from '@/components/common/admin-assignment-overview-modal'

export const columns: ColumnDef<any>[] = [
  {
    id: 'classTopic',
    header: 'Name',
    cell: ({ row }) => {
      return (
        <React.Fragment>
          <div className="font-semibold">{row.original?.assignment?.assignmentName}</div>
          <div>Lesson: {row.original?.assignment?.classTopic?.title}</div>
          <div>Class: {row.original?.assignment?.classTopic?.class?.className}</div>
        </React.Fragment>
      )
    },
    meta: {
      filterType: 'selectDropdown',
      filterLabel: 'Lessons'
    },
    size: 250
  },
  {
    id: 'student',
    accessorKey: 'student.fullUserName',
    header: 'Student',
    meta: {
      filterType: 'selectDropdown',
      filterLabel: 'Students'
    }
  },
  {
    id: 'coach',
    header: 'Coach',
    accessorKey: 'coachFullName',
    meta: {
      filterType: 'selectDropdown',
      filterLabel: 'Coaches'
    }
  },
  {
    id: 'lastUpdated',
    header: 'Last Update',
    cell: ({ row }) => {
      const { submissionAt } = row.original

      return (
        <div className="flex flex-col">
          <div>{format(new Date(submissionAt), 'MM/dd/yyyy')}</div>
          <div>{format(new Date(submissionAt), 'h:mm a')}</div>
        </div>
      )
    },
    meta: {
      filterType: 'range'
    }
  },
  {
    id: 'assignmentStatus',
    header: 'Assignment Status',
    cell: ({ row }) => {
      const value = row.original.assignment.assignmentStatus.assignmentOverallStatusType.displayText
      const assignment = row.original.assignment
      const studentId = row.original?.student?.id
      // Try to extract a submissions count if provided by the API payload
      const submissionsCount = (() => {
        const status = row.original?.assignment?.assignmentStatus
        const roundFromSubmission = status?.latestSubmission?.submissionType?.round
        const roundFromFeedback = status?.latestFeedback?.submissionType?.round
        return (
          (typeof roundFromSubmission === 'number' && roundFromSubmission) ||
          (typeof roundFromFeedback === 'number' && roundFromFeedback) ||
          undefined
        )
      })()

      // Open the Admin Assignment Overview modal with student context when clicking the status badge
      return (
        <AdminAssignmentOverviewModal data={assignment} studentId={studentId}>
          <div className="flex flex-col items-start gap-1 cursor-pointer">
            <Badge variant={getBadgeVariant(value)} size="table">
              {value}
            </Badge>
            {typeof submissionsCount === 'number' && (
              <Badge
                variant="default"
                className="bg-transparent border border-gray-400 text-gray-700 rounded-full px-2 py-0 text-xsm normal-case"
              >
                {submissionsCount} {submissionsCount === 1 ? 'Submission' : 'Submissions'}
              </Badge>
            )}
          </div>
        </AdminAssignmentOverviewModal>
      )
    },
    meta: {
      filterType: 'select'
    }
  },
  {
    id: 'submissionUsageType',
    header: 'Update Type',
    accessorKey: 'submissionType.submissionTypeUsageType.submissionTypeUsageName',
    meta: {
      filterType: 'selectDropdown'
    }
  },
  {
    id: 'allowedForPublication',
    header: 'Allowed for Publication',
    cell: ({ row }) => {
      return <>{row.original.assignment.publishingAllowed ? 'Yes' : 'No'}</>
    },
    meta: {
      filterType: 'boolean',
      filterLabel: 'Allowed for Publication'
    }
  },
  {
    id: 'completed',
    header: 'Assignment Completed',
    cell: ({ row }) => {
      // TODO: some better option to handle this enums?
      const completedStatuses = ['COMPLETED', 'PUBLISHED', 'TO_BE_PUBLISHED', 'PLAGIARIZED']

      const assignmentStatus =
        row.original?.assignment?.assignmentStatus?.assignmentOverallStatusType
          ?.assignmentOverallStatus

      if (assignmentStatus) {
        return <>{completedStatuses.includes(assignmentStatus) ? 'Yes' : 'No'}</>
      } else {
        return <>Unknown</>
      }
    },
    meta: {
      filterType: 'boolean',
      filterLabel: 'Assignment Completed'
    }
  },
  {
    id: 'approvedForPublication',
    header: 'Approved for Publication',
    cell: ({ row }) => {
      const value = row.original.readyToBePublished
      return <>{value === null || value === undefined ? 'N/A' : value ? 'Yes' : 'No'}</>
    },
    meta: {
      filterType: 'boolean',
      filterLabel: 'Approved for Publication'
    }
  },
  {
    header: 'Accepted for Publication',
    cell: ({ row }) => {
      const value = row.original.publishingDenied
      return <>{value === null || value === undefined ? 'N/A' : value ? 'Yes' : 'No'}</>
    }
  },
  {
    id: 'published',
    header: 'Published',
    cell: ({ row }) => {
      const value = row.original.published
      return <>{value === null || value === undefined ? 'N/A' : value ? 'Yes' : 'No'}</>
    },
    meta: {
      filterType: 'boolean'
    }
  }
]
