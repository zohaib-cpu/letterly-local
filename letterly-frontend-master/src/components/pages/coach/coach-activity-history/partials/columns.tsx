import { ColumnDef } from '@tanstack/react-table'

// import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
// import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import React from 'react'
import { format } from 'date-fns'

// TODO: actions TBC?
export const columns: ColumnDef<any>[] = [
  {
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
    size: 250
  },
  {
    accessorKey: 'student.fullUserName',
    header: 'Student'
  },
  {
    header: 'Last Update',
    cell: ({ row }) => {
      const { submissionAt } = row.original

      return (
        <div className="flex flex-col">
          <div>{format(new Date(submissionAt), 'MM/dd/yyyy')}</div>
          <div>{format(new Date(submissionAt), 'h:mm a')}</div>
        </div>
      )
    }
  },
  {
    header: 'Update Type',
    accessorKey: 'submissionType.submissionTypeUsageType.submissionTypeUsageName'
  },
  {
    header: 'Allowed for Publication',
    cell: ({ row }) => {
      return <>{row.original.assignment.publishingAllowed ? 'Yes' : 'No'}</>
    }
  },
  {
    header: 'Assignment Completed',
    cell: ({ row }) => {
      return (
        <>
          {row.original.assignment.assignmentStatus.assignmentOverallStatus === 'COMPLETED'
            ? 'Yes'
            : 'No'}
        </>
      )
    }
  },
  {
    header: 'Approved for Publication',
    cell: ({ row }) => {
      const value = row.original.readyToBePublished
      return <>{value === null || value === undefined ? 'N/A' : value ? 'Yes' : 'No'}</>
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
    header: 'Published',
    cell: ({ row }) => {
      const value = row.original.published
      return <>{value === null || value === undefined ? 'N/A' : value ? 'Yes' : 'No'}</>
    }
  }
  // {
  //   id: 'actions',
  //   cell: () => {
  //     return (
  //       <ActionsEllipsisDropdown>
  //         <DropdownMenuItem>Action 1</DropdownMenuItem>
  //         <DropdownMenuItem>Action 2</DropdownMenuItem>
  //       </ActionsEllipsisDropdown>
  //     )
  //   },
  //   header: ''
  // }
]
