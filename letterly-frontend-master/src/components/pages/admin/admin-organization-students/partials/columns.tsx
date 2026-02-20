import React from 'react'
import { ColumnDef } from '@tanstack/react-table'

import { format } from 'date-fns'
import { StudentActions } from './student-actions'
import { ArrowRight, Flag, Info } from 'lucide-react'
import { AdminStudentDto, CoachDto } from '@/services/LetterlyApi'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Routes } from '@/data/routes'
import { URL_PARAMS } from '@/data/url-params'
import { slugify } from '@/utils/slugify'
import Link from 'next/link'
import { StatusBadge } from '@/components/common/status-badge/status-badge'
import { ClassEnrollmentsCell } from './class-enrollments-cell'

const StatusHeaderWithTooltip: React.FC = React.memo(() => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="flex items-center gap-1 cursor-help">
          <span>Account Status</span>
          <Info className="h-4 w-4 text-gray-400" />
        </div>
      </TooltipTrigger>
      <TooltipContent
        className="max-w-md p-4 text-sm bg-white border border-gray-200 shadow-lg"
        side="bottom"
      >
        <div className="space-y-3">
          <div className="font-semibold text-gray-900">Student Status Fields Explained</div>

          <div className="space-y-2">
            <div>
              <div className="font-medium text-gray-800">Account Status (Primary)</div>
              <div className="text-gray-600">
                Detailed status from system: <strong>Active</strong>, <strong>Inactive</strong>,
                <strong>Suspended</strong>, <strong>Pending</strong>, or <strong>Invited</strong>
              </div>
            </div>

            <div>
              <div className="font-medium text-gray-800">User Active Flag (Fallback)</div>
              <div className="text-gray-600">
                Simple boolean: Student account is either <strong>Active</strong> or{' '}
                <strong>Inactive</strong>
              </div>
            </div>

            <div>
              <div className="font-medium text-gray-800">Class Enrollment Status</div>
              <div className="text-gray-600">
                Individual status for each class enrollment (shown in Class Enrollments column)
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-200">
            <div className="font-medium text-gray-800 mb-1">Status Priority:</div>
            <div className="text-gray-600">
              System shows Account Status when available, falls back to Active Flag if missing.
              Inconsistencies trigger warnings.
            </div>
          </div>
        </div>
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
))

const ViewUserProfileCell: React.FC<{ row: { original: AdminStudentDto }; currentScope: string }> =
  React.memo(({ row, currentScope }) => {
    const href = React.useMemo(
      () =>
        `${currentScope}${Routes.ADMIN_STUDENTS}/${slugify(row.original.fullUserName)}.${row.original.id}?${URL_PARAMS.STUDENT_ID}=${row.original.id}`,
      [currentScope, row.original]
    )
    return (
      <Link href={href} className="flex justify-center items-center ml-[-20px]">
        <Button
          title="View Profile"
          className="p-1 h-8 w-8 bg-others-violet hover:bg-others-purple-light border-primary rounded-full transition-colors"
        >
          <ArrowRight className="text-primary" />
        </Button>
      </Link>
    )
  })

export const getColumns = (currentScope: string): ColumnDef<AdminStudentDto>[] => [
  {
    id: 'flag',
    cell: ({ row }) => row.original.tutoringClassAssigned && <Flag />,
    header: ''
  },
  {
    accessorKey: 'firstName',
    header: 'First Name'
  },
  {
    accessorKey: 'lastName',
    header: 'Last Name'
  },
  {
    accessorKey: 'age',
    header: 'Age'
  },
  {
    id: 'coachIds',
    accessorKey: 'coaches',
    header: 'User Assigned Coach',
    cell: ({ row }) => {
      const coaches = row.original.coaches as unknown as CoachDto[]

      return coaches?.length ? (
        <div className="flex flex-col gap-1">
          {coaches.map((coach) => (
            <div key={coach.id}>{`${coach.fullUserName}`}</div>
          ))}
        </div>
      ) : (
        '-'
      )
    }
  },
  {
    id: 'classIds',
    accessorKey: 'classStats.activeClassCount',
    header: 'Class Enrollments',
    cell: ({ row }) => (
      <ClassEnrollmentsCell
        studentId={row.original.id}
        // @ts-expect-error - api type not updated for classStats
        classStats={row.original.classStats}
      />
    )
  },
  {
    accessorKey: 'household.householdName',
    header: 'House Holdname',
    cell: ({ row }) => {
      if (row.original.householdStudentCount === 0)
        return <span>{row.original.household?.householdName}</span>

      return (
        <div className="flex flex-col">
          <span>{row.original.household?.householdName}</span>
          <Button variant="link" onClick={() => row.toggleExpanded()} className="px-0 self-start">
            {row.getIsExpanded() ? 'Hide Siblings' : 'Show Siblings'}
          </Button>
        </div>
      )
    }
  },
  {
    accessorKey: 'createdAt',
    header: 'Created Date',
    cell: ({ row }) => {
      const { createdAt } = row.original

      return (
        <div className="flex flex-col">
          <div>{format(new Date(createdAt), 'MM/dd/yyyy')}</div>
          <div>{format(new Date(createdAt), 'h:mm a')}</div>
        </div>
      )
    }
  },
  {
    id: 'status',
    accessorKey: 'active',
    header: () => <StatusHeaderWithTooltip />,
    cell: ({ row }) => (
      <StatusBadge
        userLinkStatusId={
          row.original?.userLinkStatus?.id ? Number(row.original.userLinkStatus.id) : undefined
        }
        fallbackActive={row.original?.active}
        showConsistencyWarning={true}
      />
    )
  },
  {
    id: 'view-user-profile',
    header: 'Profile',
    cell: ({ row }) => <ViewUserProfileCell row={row as any} currentScope={currentScope} />
  },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) => <StudentActions data={row.original} />
  }
]
