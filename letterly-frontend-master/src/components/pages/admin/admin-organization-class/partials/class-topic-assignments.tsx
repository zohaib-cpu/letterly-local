import React from 'react'
import { useAdminAssignments } from '@/services/query/useAdminAssignments'
import { useClassId } from '@/hooks/useClassId'
import { useOrganization } from '@/hooks/useOrganization'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { AssignmentDto } from '@/services/LetterlyApi'
import { Badge } from '@/components/ui/badge'
import { getBadgeVariant } from '@/utils/get-badge-variant'
import { EditAssignment, DeleteAssignmentDialog } from '@/components/common/admin-assignment-dialog'
import { Button } from '@/components/ui/button'
import { Pencil } from 'lucide-react'
import { useHighlightedAssignments } from '@/context/highlighted-assignments-provider'
import { InlineEditableDate } from './class-topic-assignments/inline-editable-date'
import { InlineEditableSwitch } from './class-topic-assignments/inline-editable-switch'

interface ClassTopicAssignmentsProps {
  classTopicId: number
}

export const ClassTopicAssignments: React.FC<ClassTopicAssignmentsProps> = ({ classTopicId }) => {
  const { classId } = useClassId()
  const { organization } = useOrganization()
  const { isAssignmentHighlighted } = useHighlightedAssignments()

  const {
    data: assignmentData,
    error: assignmentError,
    isError: isAssignmentError,
    isPending: isAssignmentPending
  } = useAdminAssignments([
    organization,
    classId,
    classTopicId,
    {
      page: 1,
      take: 100 // Get all assignments for this class topic
    }
  ])

  if (isAssignmentPending) {
    return (
      <div className="p-4">
        <ViewLoadingTable />
      </div>
    )
  }

  if (isAssignmentError) {
    return (
      <div className="p-4">
        <ViewError error={assignmentError} />
      </div>
    )
  }

  const assignments = assignmentData?.rawData?.data || []

  if (assignments.length === 0) {
    return (
      <div className="p-4 text-sm text-muted-foreground">
        No assignments yet. Click &quot;+ Add Content&quot; to add an assignment.
      </div>
    )
  }

  const shouldShowInlineFields = (assignmentType: string): boolean => {
    const normalizedType = assignmentType.toUpperCase()
    return ['ESSAY', 'WORKSHEET', 'RECORDING', 'LESSON'].includes(normalizedType)
  }

  return (
    <div className="divide-y">
      {assignments.map((assignment: AssignmentDto) => {
        const isHighlighted = isAssignmentHighlighted(assignment.id)
        const assignmentType = assignment.assignmentType?.assignmentType || ''
        const isFree = Boolean(assignment.isFree)
        const showInlineFields = shouldShowInlineFields(assignmentType)

        return (
          <div
            key={assignment.id}
            className={`grid grid-cols-[2fr_1fr_1.5fr_1fr_auto] items-center p-4 hover:bg-gray-100 border-l-4 border-transparent gap-4 ${
              isHighlighted ? 'animate-pulse bg-green-50 border-green-300' : ''
            }`}
          >
            <div className="flex items-center justify-start gap-2">
              <EditAssignment
                data={assignment}
                triggerButton={
                  <button
                    type="button"
                    className="font-medium text-left hover:text-primary cursor-pointer hover:underline"
                    title="Edit assignment"
                  >
                    {assignment.assignmentName}
                  </button>
                }
              />
              {isFree && (
                <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 border border-gray-300 rounded">
                  free
                </span>
              )}
            </div>
            <div className="flex items-center justify-center">
              <Badge variant={getBadgeVariant(assignmentType)} size="table">
                {assignmentType}
              </Badge>
            </div>
            {showInlineFields ? (
              <>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                    Due date:
                  </span>
                  <InlineEditableDate assignment={assignment} value={assignment.dueDate} />
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                    Active:
                  </span>
                  <InlineEditableSwitch
                    assignment={assignment}
                    value={assignment.active}
                  />
                </div>
              </>
            ) : (
              <>
                <div></div>
                <div></div>
              </>
            )}
            <div className="flex items-center justify-end gap-2">
              <EditAssignment
                data={assignment}
                triggerButton={
                  <Button type="button" variant="ghost" className="p-2" title="Edit">
                    <Pencil size={16} />
                  </Button>
                }
              />
              <DeleteAssignmentDialog
                id={assignment.id}
                classId={assignment.classTopic.class.id}
                classTopicId={assignment.classTopic.id}
                name={assignment.assignmentName}
                variant="button"
                buttonClassName="p-2"
                title="Delete"
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
