import { ColumnDef } from '@tanstack/react-table'
import { Badge } from '../../../../ui/badge'

import { getBadgeVariant } from '../../../../../utils/get-badge-variant'
// Removed menu dropdown in favor of explicit action buttons
import { AssignmentDto } from '@/services/LetterlyApi'
import { EditAssignment, DeleteAssignmentDialog } from '@/components/common/admin-assignment-dialog'
import { ViewAssignment } from '@/components/pages/admin/admin-organization-assignments/partials/view-assignment/view-assignment'
import { Button } from '@/components/ui/button'
import { ArrowRight, Pencil } from 'lucide-react'
import React from 'react'
// Note: This list has assignment-only context (no specific student), so we use the simple view.

// Wrapper for assignment-only context (no student context)
// Use simple assignment modal instead of admin overview modal here
const AssignmentBasicModalButton: React.FC<{ data: AssignmentDto }> = ({ data }) => {
  const triggerButton = (
    <Button
      title="View Assignment"
      className="p-1 h-8 w-8 bg-others-violet hover:bg-others-purple-light border-primary rounded-full transition-colors"
    >
      <ArrowRight className="text-primary" />
    </Button>
  )

  return (
    <ViewAssignment data={data}>
      <span className="inline-flex items-center gap-1">
        <span className="h-2 w-2 rounded-full bg-violet-500" />
        {triggerButton}
      </span>
    </ViewAssignment>
  )
}

export const columns: ColumnDef<AssignmentDto>[] = [
  {
    accessorKey: 'assignmentName',
    header: 'Name'
  },
  {
    id: 'assignmentType',
    accessorKey: 'assignmentType.assignmentType',
    header: 'Assignment Type',
    cell: ({ row }) => {
      const value = row.original.assignmentType.assignmentType

      return (
        <Badge variant={getBadgeVariant(value)} size="table">
          {value.toLowerCase()}
        </Badge>
      )
    }
  },
  // Removed standalone View column; the view icon is now placed next to Edit/Delete in the Actions column
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => {
      const iconButtonClass = 'p-1 h-8 w-8 rounded-full hover:bg-gray-100'
      return (
        <div className="flex items-center gap-2 justify-center">
          {/* View */}
          <AssignmentBasicModalButton data={row.original} />
          {/* Edit */}
          <EditAssignment
            data={row.original}
            triggerButton={
              <Button type="button" variant="icon" className={iconButtonClass} title="Edit">
                <Pencil size={16} />
              </Button>
            }
          />
          {/* Delete */}
          <DeleteAssignmentDialog
            id={row.original.id}
            classId={row.original.classTopic.class.id}
            classTopicId={row.original.classTopic.id}
            name={row.original.assignmentName}
            variant="button"
          />
        </div>
      )
    }
  }
]
