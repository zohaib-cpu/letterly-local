import { Badge } from '@/components/ui/badge'
import { AssignmentDto } from '@/services/LetterlyApi'
import { getBadgeVariant } from '@/utils/get-badge-variant'
import { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { AssignmentActions } from './assignment-actions'
import { EditAssignment } from '@/components/common/admin-assignment-dialog'
import React from 'react'
import { ViewAssignment } from './view-assignment/view-assignment'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

// Wrapper for assignment-only context (no student context)
// Important: Use the simple assignment view here, not the AdminOverview modal
// The AdminAssignmentOverviewModal should only be used when there is a specific student context
const AssignmentBasicModalButton: React.FC<{ data: AssignmentDto; children: React.ReactNode }> = ({
  data,
  children
}) => {
  return (
    <ViewAssignment data={data}>
      <span className="w-full inline-flex justify-start items-center gap-1">
        <span className="h-2 w-2 rounded-full bg-violet-500" />
        {children}
      </span>
    </ViewAssignment>
  )
}

// TODO: Students, Time Remaining (z dueDate?), Status? - 2x?

export const columns: ColumnDef<AssignmentDto>[] = [
  {
    id: 'classTopic',
    accessorKey: 'assignmentName',
    header: 'Assignment Name',
    cell: ({ row }) => {
      return (
        <AssignmentBasicModalButton data={row.original}>
          <div className="cursor-pointer">
            <div className="font-semibold text-primary">{row.original.assignmentName}</div>
            <div>Lesson: {row.original.classTopic.title}</div>
            <div>Class: {row.original.classTopic.class.className}</div>
          </div>
        </AssignmentBasicModalButton>
      )
    },
    meta: {
      filterType: 'selectDropdown',
      filterLabel: 'Lesson'
    }
  },
  {
    id: 'assignmentType',
    accessorKey: 'assignmentType.assignmentType',
    header: 'Type',
    cell: ({ row }) => {
      const value = row.original.assignmentType.assignmentType

      return (
        <Badge variant={getBadgeVariant(value)} size="table">
          {value}
        </Badge>
      )
    },
    meta: {
      filterType: 'select'
    }
  },
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: 'Created',
    cell: ({ row }) => (
      <div className="flex flex-col">
        <div>{format(new Date(row.original.createdAt), 'MM/dd/yyyy')}</div>
        <div>{format(new Date(row.original.createdAt), 'h:mm a')}</div>
      </div>
    )
  },
  {
    id: 'dueDate',
    accessorKey: 'dueDate',
    header: 'Due Date',
    cell: ({ row }) => (
      <div className="flex flex-col">
        <div>{format(new Date(row.original.dueDate), 'MM/dd/yyyy')}</div>
        <div>{format(new Date(row.original.dueDate), 'h:mm a')}</div>
      </div>
    )
  },
  {
    id: 'lastUpdatedDate',
    accessorKey: 'updatedAt',
    header: 'Last Updated',
    cell: ({ row }) => {
      // Check if updatedAt exists, otherwise fall back to createdAt
      const date = row.original.updatedAt || row.original.createdAt
      return (
        <div className="flex flex-col">
          <div>{format(new Date(date), 'MM/dd/yyyy')}</div>
          <div>{format(new Date(date), 'h:mm a')}</div>
        </div>
      )
    },
    meta: {
      filterType: 'date',
      filterLabel: 'Last Updated'
    }
  },
  {
    id: 'view-assignment',
    header: 'View',
    cell: ({ row }) => {
      const triggerButton = (
        <Button
          title="View Assignment"
          className="p-1 h-8 w-8 bg-others-violet hover:bg-others-purple-light border-primary rounded-full transition-colors"
        >
          <ArrowRight className="text-primary" />
        </Button>
      )

      return (
        <div className="flex justify-center items-center">
          <AssignmentBasicModalButton data={row.original}>
            {triggerButton}
          </AssignmentBasicModalButton>
        </div>
      )
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return (
        <>
          <AssignmentActions data={row.original} />
          <EditAssignment
            data={row.original}
            extraParam={[
              {
                value: 'true',
                name: 'cloned'
              }
            ]}
            triggerButton={<div style={{ display: 'none' }} />}
          />
        </>
      )
    },
    header: ''
  }
]
