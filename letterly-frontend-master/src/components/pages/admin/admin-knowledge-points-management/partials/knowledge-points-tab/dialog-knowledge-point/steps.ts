import { DialogStep } from 'components/common/form/dialog-form/dialog-form'
import React from 'react'
import { KnowledgePointDialog } from './partials/knowledge-point-dialog'
import { KnowledgePointDialogProps } from './types'

export const KNOWLEDGE_POINTS_STEPS = (props: KnowledgePointDialogProps): DialogStep[] => [
  {
    content: React.createElement(KnowledgePointDialog, props),
    dialogContentStyles: 'max-w-2xl'
  }
]
