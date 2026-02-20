'use client'

import React from 'react'
import { AssignmentDto } from '@/services/LetterlyApi'
import { Badge } from '@/components/ui/badge'
import { getBadgeVariant } from '@/utils/get-badge-variant'
import { format } from 'date-fns'

interface AssignmentPageHeaderProps {
  assignment: AssignmentDto
}

/**
 * Shared header component for assignment pages
 * Displays assignment title, type badge, and due date
 */
export const AssignmentPageHeader: React.FC<AssignmentPageHeaderProps> = ({ assignment }) => {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-2">
        <h1 className="text-2xl font-bold text-gray-900">{assignment.assignmentName}</h1>
        {assignment.assignmentType?.assignmentType && (
          <Badge
            variant={getBadgeVariant(assignment.assignmentType.assignmentType)}
            className="text-sm rounded-lg py-1 px-2 whitespace-nowrap"
          >
            {assignment.assignmentType.assignmentType}
          </Badge>
        )}
      </div>
      {/* Show due date for non-subscription assignments */}
      {!assignment.isSubscriptionProgram && assignment.dueDate && (
        <div className="text-gray-600 text-lg mb-4">
          <span className="font-medium">Due:</span>{' '}
          <span>{format(new Date(assignment.dueDate), 'MM/dd/yyyy')}</span>{' '}
          <span className="text-base">{format(new Date(assignment.dueDate), 'h:mm a')}</span>
        </div>
      )}
    </div>
  )
}
