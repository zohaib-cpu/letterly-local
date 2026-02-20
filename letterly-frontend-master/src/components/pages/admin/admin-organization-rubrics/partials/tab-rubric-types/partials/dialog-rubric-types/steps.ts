import { DialogStep } from '@/components/common/form/dialog-form/dialog-form'
import React from 'react'
import { RubricTypeDialogProps } from './types'
import { RubricTypeContent } from './rubric-type-content'
import { ViewOwnersContent } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubrics/partials/rubric-names-dialog/view-owners-content'

export const RUBRIC_TYPE_STEPS = (props: RubricTypeDialogProps): DialogStep[] => [
  {
    content: React.createElement(RubricTypeContent, props),
    dialogContentStyles: 'max-w-2xl'
  }
]

export const VIEW_OWNERS_STEP: DialogStep[] = [
  {
    content: React.createElement(ViewOwnersContent),
    dialogContentStyles: 'max-w-2xl'
  }
]
