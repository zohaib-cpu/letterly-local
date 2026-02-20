import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { CopyRelationDialog } from './partials/copy-relation-dialog'

export const COPY_RELATION_STEPS = (): DialogStep[] => [
  {
    content: React.createElement(CopyRelationDialog),
    dialogContentStyles: 'max-w-md'
  }
]
