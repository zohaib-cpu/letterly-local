import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { CloneAssignmentDialog } from '@/components/pages/admin/admin-organization-assignments/partials/clone-assignments/partials/assignment-dialog'

export const CLONE_ASSIGNMENT_STEPS: DialogStep[] = [
  {
    content: React.createElement(CloneAssignmentDialog),
    dialogContentStyles: 'max-w-4xl'
  }
]
